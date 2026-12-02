import { test, expect, type Page } from '@playwright/test'

async function openDgPage(page: Page, pageId: string) {
  await page.addInitScript(() => {
    localStorage.setItem('kr-dg-exam', 'dg')
    localStorage.setItem('kr-dg-training', '0')
    localStorage.setItem('kr-dg-flow', '1')
  })
  await page.goto(`#${pageId}`)
  await page.locator(`#page-${pageId}`).waitFor({ state: 'visible' })
  await page.locator(`#page-${pageId}`).scrollIntoViewIfNeeded()
}

test.describe('dg exam', () => {
  test('third tab switches to differential geometry', async ({ page }) => {
    await page.goto('./')
    await expect(page.getByRole('tab', { name: 'ДГ' })).toBeVisible({ timeout: 30_000 })
    await page.getByRole('tab', { name: 'ДГ' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toContainText('векторный анализ')
    await expect(page.getByRole('tab', { name: 'ДГ' })).toHaveAttribute('aria-selected', 'true')
  })

  test('KaTeX and figures on guide pages', async ({ page }) => {
    await openDgPage(page, 'dg-operators')
    const block = page.locator('#page-dg-operators')
    await expect(block.locator('.katex').first()).toBeVisible()
    await expect(block.locator('figure.fig')).toBeVisible()

    await openDgPage(page, 'dg-1-1')
    await expect(page.locator('#page-dg-1-1 .katex').first()).toBeVisible()
  })
})