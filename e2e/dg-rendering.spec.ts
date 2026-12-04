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

    await openDgPage(page, 'dg-alg-lines')
    await expect(page.locator('#page-dg-alg-lines .katex').first()).toBeVisible()
    await expect(page.locator('#page-dg-alg-lines table.md-table')).toBeVisible()

    await openDgPage(page, 'dg-1-1')
    await expect(page.locator('#page-dg-1-1 .katex').first()).toBeVisible()
  })

  test('variant 2 task 3 title renders vector unit symbols', async ({ page }) => {
    await openDgPage(page, 'dg-2-3')
    const heading = page.locator('#page-dg-2-3 .article-head h2')
    await expect(heading.locator('.katex')).toBeVisible()
    await expect(heading).not.toHaveText(/mathbf/i)
    await expect(heading).not.toHaveText(/ymathb/i)
  })

  test('answers matrix has seven columns in variant 4 row', async ({ page }) => {
    await openDgPage(page, 'dg-answers')
    const variantRow = page.locator('#page-dg-answers table.md-table tbody tr').last()
    await expect(variantRow.locator('td')).toHaveCount(7)
  })
})