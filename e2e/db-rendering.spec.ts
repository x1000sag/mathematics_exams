import { test, expect, type Page } from '@playwright/test'

async function openDbPage(page: Page, pageId: string) {
  await page.addInitScript(() => {
    localStorage.setItem('kr-dg-exam', 'db')
    localStorage.setItem('kr-dg-training', '0')
    localStorage.setItem('kr-dg-flow', '1')
  })
  await page.goto(`#${pageId}`)
  await page.locator(`#page-${pageId}`).waitFor({ state: 'visible' })
  await page.locator(`#page-${pageId}`).scrollIntoViewIfNeeded()
}

test.describe('db exam rendering', () => {
  test('exam switcher shows Рубеж БД tab', async ({ page }) => {
    await page.goto('./')
    await expect(page.locator('#root .shell')).toBeVisible({ timeout: 30_000 })
    await expect(page.getByRole('tab', { name: 'Рубеж БД' })).toBeVisible()
  })

  test('guide tables and KaTeX on db cheatsheet', async ({ page }) => {
    await openDbPage(page, 'db-lec7')
    const section = page.locator('#page-db-lec7')
    await expect(section.locator('table.md-table').first()).toBeVisible()
    await expect(section.locator('.katex').first()).toBeVisible()
  })

  test('B+ tree cheatsheet renders ASCII diagram in a pre block', async ({ page }) => {
    await openDbPage(page, 'db-btree')
    const section = page.locator('#page-db-btree')
    const pre = section.locator('pre.code-block')
    await expect(pre).toBeVisible()
    await expect(pre).toContainText('корень')
    await expect(section).not.toContainText('```')
  })

  test('variant ticket blocks render', async ({ page }) => {
    await openDbPage(page, 'db-1-01')
    const ticket = page.locator('#page-db-1-01')
    await expect(ticket.getByRole('heading', { name: 'Условие' })).toBeVisible()
    await expect(ticket.locator('.callout.idea')).toBeVisible()
    await expect(ticket.locator('.callout.solution')).toBeVisible()
    await expect(ticket.locator('.callout.answer')).toBeVisible()
  })
})