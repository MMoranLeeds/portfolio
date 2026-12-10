import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('reduced motion keeps the shopping demo manual and before the overview', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const demoRequests: string[] = []
  await page.route('**/videos/huugo-shopping-demo.mp4', async (route) => {
    demoRequests.push(route.request().url())
    await route.continue()
  })
  await page.goto('/work/huugo-from-fruugo')
  const demo = page.locator('#huugo-shopping-demo')
  await expect(
    demo.getByRole('heading', { level: 2, name: 'From product discovery to basket' }),
  ).toBeVisible()
  await expect(demo.locator('video')).toHaveCount(0)
  expect(demoRequests).toEqual([])
  expect(
    await demo.evaluate((element) =>
      Boolean(
        element.compareDocumentPosition(document.querySelector('.case-outcome')!) &
        Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ),
  ).toBe(true)
  const play = demo.getByRole('button', { name: /Play video/ })
  await play.focus()
  await page.keyboard.press('Enter')
  await expect(demo.locator('video')).toHaveAttribute('src', '/videos/huugo-shopping-demo.mp4')
  await expect(demo.locator('video')).toBeFocused()
  await expect.poll(() => demoRequests.length).toBeGreaterThan(0)
  await demo.getByText('Read a description of the demo', { exact: true }).click()
  await expect(demo.getByText(/estimated arrival is after Christmas/)).toBeVisible()
  await expect(
    page.getByRole('button', { name: 'Play video: Introducing the standalone experience' }),
  ).toHaveCount(1)
})

test('the demo autoplays visibly, preserves pauses and does not steal focus', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/work/huugo-from-fruugo')
  const demo = page.locator('#huugo-shopping-demo')
  await demo.scrollIntoViewIfNeeded()
  const media = demo.locator('video')
  await expect.poll(() => media.evaluate((video: HTMLVideoElement) => !video.paused)).toBe(true)
  await expect(media).not.toBeFocused()
  await expect(media).toHaveJSProperty('controls', true)
  await expect(demo.locator('.project-video-toggle')).toHaveCount(0)
  await media.focus()
  await page.keyboard.press('Space')
  await page
    .getByRole('heading', { name: 'Learning and next steps', exact: true })
    .scrollIntoViewIfNeeded()
  await demo.scrollIntoViewIfNeeded()
  await expect.poll(() => media.evaluate((video: HTMLVideoElement) => video.paused)).toBe(true)
  await media.focus()
  await page.keyboard.press('Space')
  await expect.poll(() => media.evaluate((video: HTMLVideoElement) => !video.paused)).toBe(true)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect.poll(() => media.evaluate((video: HTMLVideoElement) => video.paused)).toBe(true)
})

test('Huugo is selected work rather than duplicated homepage copy', async ({ page }) => {
  await page.goto('/')
  await expect(
    page.getByRole('heading', {
      name: 'Putting this into practice: Huugo from Fruugo',
    }),
  ).toHaveCount(0)
  await expect(page.locator('.project-card')).toHaveCount(8)
  await page
    .getByRole('link', {
      name: 'Read case study: Huugo from Fruugo',
      exact: true,
    })
    .click()
  await expect(page).toHaveURL(/\/work\/huugo-from-fruugo$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Huugo from Fruugo')
  await expect(page).toHaveTitle('Huugo from Fruugo | Matthew Moran')
  await expect(
    page.getByRole('heading', {
      name: 'From character design to an agent-supported workflow',
      exact: true,
    }),
  ).toBeVisible()
})

test('Huugo content, evidence and future scope are accessible', async ({ page }) => {
  await page.goto('/work/huugo-from-fruugo')
  await expect(page.locator('.case-evidence li')).toHaveCount(2)
  await expect(
    page.getByRole('heading', {
      name: 'Staged deployment and early findings',
      exact: true,
    }),
  ).toBeVisible()
  await page.locator('.section-sources a[href="#source-nl-integration"]').click()
  await expect(page.locator('#source-nl-integration')).toBeInViewport()
  const scan = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(scan.violations).toEqual([])
})

test('Huugo reflows at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto('/work/huugo-from-fruugo')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('the curated Huugo variants have labels and individual enlargements', async ({ page }) => {
  await page.goto('/work/huugo-from-fruugo')
  const gallery = page.locator('.case-image-sequence--gallery')
  await expect(gallery.locator('figure')).toHaveCount(8)
  await expect(gallery.getByRole('img')).toHaveCount(8)
  await expect(gallery.getByText('Dark-season safety · Finland', { exact: true })).toBeVisible()
  await expect(gallery.getByText('Black Friday · UK', { exact: true })).toBeVisible()
  await gallery.getByRole('button').first().click()
  await expect(page.getByRole('dialog', { name: 'Image viewer' })).toBeVisible()
  await expect(page.getByRole('dialog').getByRole('img')).toHaveAttribute(
    'alt',
    /high-visibility yellow vest/,
  )
})
