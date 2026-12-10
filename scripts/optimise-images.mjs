import { removeRetiredPortfolioAssets } from './remove-retired-portfolio-assets.mjs'
import { readdir, mkdir, rm, rename, writeFile, readFile, copyFile, stat } from 'node:fs/promises'
import { watch } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import sharp from 'sharp'
import { createHash } from 'node:crypto'

const root = fileURLToPath(new URL('../', import.meta.url))
const originals = path.join(root, 'src/assets/images/original')
const publicOriginals = path.join(root, 'public/images')
const output = path.join(root, 'src/assets/images/dist')
const staging = path.join(root, 'src/assets/images/.staging')

async function listImages(directory) {
  const files = []
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const location = path.join(directory, entry.name)
    if (entry.isDirectory()) files.push(...(await listImages(location)))
    else if (/\.(jpe?g|png|webp|avif)$/i.test(entry.name)) files.push(location)
  }
  return files.sort()
}

async function optimise() {
  await removeRetiredPortfolioAssets()
  await mkdir(originals, { recursive: true })
  const sources = [
    ...(await listImages(originals)).map((source) => ({
      source,
      stem: path.relative(originals, source).replace(/\.(jpe?g|png|webp|avif)$/i, ''),
    })),
    ...(await listImages(publicOriginals)).map((source) => ({
      source,
      stem: path.join(
        'covers',
        path.relative(publicOriginals, source).replace(/\.(jpe?g|png|webp|avif)$/i, ''),
      ),
    })),
  ]
  const names = new Set()
  const jobs = sources.map(({ source, stem }) => {
    const portrait = stem === 'profile'
    const widths = portrait
      ? [320, 640]
      : stem.startsWith('covers/')
        ? [320, 480, 640, 960, 1600]
        : [320, 640, 960, 1600]
    for (const width of widths) {
      const suffix = width === (portrait ? 640 : 1600) ? '' : `-${width}`
      const name = stem + suffix + '.avif'
      if (names.has(name.toLowerCase())) throw new Error(`Image filename collision: ${name}`)
      names.add(name.toLowerCase())
    }
    return { source, stem, widths }
  })
  if (!names.has('profile.avif'))
    throw new Error(
      'Add profile.jpg, profile.jpeg, profile.png or profile.webp to src/assets/images/original.',
    )
  await rm(staging, { recursive: true, force: true })
  await mkdir(staging, { recursive: true })
  const started = Date.now()
  const cacheName = 'optimisation-cache.json'
  let previousCache = {}
  try {
    previousCache = JSON.parse(await readFile(path.join(output, cacheName), 'utf8'))
  } catch {
    /* First AVIF run or missing cache. */
  }
  const cache = {}
  let encoded = 0
  let reused = 0
  const coverMetadata = {}
  const imageMetadata = {}
  try {
    const processJob = async ({ source, stem, widths }) => {
      const portrait = stem === 'profile'
      const detailed =
        /^(onboarding|cards|accessible-trades|localisation|cookie-consent|design-system-integration)\//.test(
          stem,
        ) ||
        (stem.startsWith('huugo/') &&
          !stem.startsWith('huugo/variant-') &&
          !stem.startsWith('huugo/campaign-') &&
          stem !== 'huugo/master') ||
        stem.startsWith('nextramble/') ||
        stem.startsWith('nextramble-android/')
      const options = { quality: detailed ? 70 : 60, effort: 4, chromaSubsampling: '4:4:4' }
      const signature = createHash('sha256')
        .update(await readFile(source))
        .update(JSON.stringify({ version: 1, widths, portrait, options, sharp: sharp.versions }))
        .digest('hex')
      const cached = previousCache[stem]
      let reusable = cached?.signature === signature
      if (reusable) {
        try {
          for (const width of widths) {
            const suffix = width === (portrait ? 640 : 1600) ? '' : `-${width}`
            const name = stem + suffix + '.avif'
            if (!cached.images[name]) throw new Error('Incomplete cache')
            if ((await stat(path.join(output, name))).size !== cached.images[name].bytes)
              throw new Error('Incomplete cached image')
          }
        } catch {
          reusable = false
        }
      }
      const images = {}
      for (const width of widths) {
        const suffix = width === (portrait ? 640 : 1600) ? '' : `-${width}`
        const name = stem + suffix + '.avif'
        const destination = path.join(staging, name)
        await mkdir(path.dirname(destination), { recursive: true })
        let size
        if (reusable) {
          await copyFile(path.join(output, name), destination)
          size = cached.images[name]
          reused++
        } else {
          const pipeline = sharp(source).rotate()
          if (portrait)
            pipeline.resize({ width, height: width, fit: 'cover', position: 'attention' })
          else pipeline.resize({ width, withoutEnlargement: true })
          const info = await pipeline.avif(options).toFile(destination)
          size = { width: info.width, height: info.height, bytes: info.size }
          encoded++
          console.log(`${stem} → ${name} (${info.width}×${info.height}, ${info.size} bytes)`)
        }
        images[name] = size
        imageMetadata[name] = size
        if (stem.startsWith('covers/')) coverMetadata[name] = size
      }
      cache[stem] = { signature, images }
    }
    // Two source jobs at a time bound CPU/memory use. Wait for every worker
    // before cleaning staging on failure; preserve the previous output on errors.
    let next = 0
    let failure
    const worker = async () => {
      while (next < jobs.length && !failure) {
        const job = jobs[next++]
        try {
          await processJob(job)
        } catch (error) {
          failure = error
        }
      }
    }
    await Promise.all([worker(), worker()])
    if (failure) throw failure
    await writeFile(path.join(staging, cacheName), JSON.stringify(cache))
    await mkdir(path.join(staging, 'covers'), { recursive: true })
    await writeFile(
      path.join(staging, 'metadata.json'),
      JSON.stringify(Object.fromEntries(Object.entries(imageMetadata).sort()), null, 2) + '\n',
    )
    await writeFile(
      path.join(staging, 'covers/metadata.json'),
      JSON.stringify(Object.fromEntries(Object.entries(coverMetadata).sort()), null, 2) + '\n',
    )
    await rm(output, { recursive: true, force: true })
    await rename(staging, output)
    console.log(
      `AVIF images: ${encoded} encoded, ${reused} cached, ${((Date.now() - started) / 1000).toFixed(1)}s.`,
    )
  } catch (error) {
    await rm(staging, { recursive: true, force: true })
    throw error
  }
}

await optimise()
if (process.argv.includes('--watch')) {
  let timer
  let running = false
  let pending = false
  const run = async () => {
    if (running) {
      pending = true
      return
    }
    running = true
    try {
      await optimise()
    } catch (error) {
      console.error(error.message)
    } finally {
      running = false
      if (pending) {
        pending = false
        void run()
      }
    }
  }
  const schedule = () => {
    clearTimeout(timer)
    timer = setTimeout(() => void run(), 250)
  }
  watch(originals, { recursive: true }, schedule)
  watch(publicOriginals, { recursive: true }, schedule)
  console.log(
    'Watching original images and public covers. Keep this running alongside npm run dev.',
  )
}
