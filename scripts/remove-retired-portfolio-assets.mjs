import { rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

// Explicitly retired full dashboards. Cropped task-card assets are retained.
export async function removeRetiredPortfolioAssets() {
  // Retire helpers and application notes supplied only by the superseded NDA ZIPs.
  // These exact paths were not part of the original portfolio project.
  for (const retired of [
    'docs/artwork/render-confidentiality-examples.mjs',
    'APPLY-CONFIDENTIALITY-UPDATES.md',
    'UPDATE-MANIFEST.json',
    'DELETED-FILES.txt',
  ]) {
    await rm(new URL(`../${retired}`, import.meta.url), { force: true })
  }
  for (const name of ['merchant-english', 'merchant-chinese']) {
    for (const extension of ['png', 'jpg', 'jpeg', 'webp', 'avif']) {
      await rm(
        new URL(`../src/assets/images/original/localisation/${name}.${extension}`, import.meta.url),
        { force: true },
      )
    }
    for (const extension of ['webp', 'avif']) {
      for (const suffix of ['', '-320', '-640', '-960']) {
        await rm(
          new URL(
            `../src/assets/images/dist/localisation/${name}${suffix}.${extension}`,
            import.meta.url,
          ),
          { force: true },
        )
      }
    }
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  await removeRetiredPortfolioAssets()
  console.log(
    'Removed retired full-dashboard originals and generated variants. Cropped task-card images retained.',
  )
}
