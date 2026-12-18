import { test, expect } from '@playwright/test';

test.describe('Wikipedia: текст, поиск и навигация', () => {
  test('Шаг 1: проверка наличия ключевых текстов на главной странице', async ({ page }) => {
    await page.goto('/wiki/Main_Page');
    await expect(page.locator('text=Welcome to Wikipedia')).toBeVisible();
    await expect(page.locator('text=From today\'s featured article')).toBeVisible();
    await expect(page.locator('text=Did you know ...')).toBeVisible();
  });

  test('Шаг 2: работа с поисковой формой', async ({ page }) => {
    await page.goto('/wiki/Main_Page');

    const searchInput = page.locator('#searchInput');
    await searchInput.fill('Playwright');
    await searchInput.press('Enter');

    await page.waitForURL(/\/wiki\/Playwright/);
    await expect(page.locator('#firstHeading')).toHaveText('Playwright');
  });

  test('Шаг 3: переход на другую страницу (Random article)', async ({ page }) => {
    await page.goto('/wiki/Main_Page');
    const mainUrl = page.url();
    await page.goto('/wiki/Special:Random');
    await expect(page).not.toHaveURL(mainUrl);
    await expect(page.locator('#firstHeading')).toBeVisible();
  });
});