import { test, expect } from '@playwright/test';

test.describe('Cross-Browser AI Testing', () => {
  test.use({ browserName: 'chromium' });

  test('chromium - basic navigation', async ({ page }) => {
    await page.goto('https://example.com');

    await expect(page).toHaveTitle(/Example Domain/);

    const isChromium = /Chrome/.test(await page.evaluate(() => navigator.userAgent));
    expect(isChromium).toBeTruthy();
  });

  test.use({ browserName: 'firefox' });

  test('firefox - basic navigation', async ({ page }) => {
    await page.goto('https://example.com');

    await expect(page).toHaveTitle(/Example Domain/);

    const isFirefox = /Firefox/.test(await page.evaluate(() => navigator.userAgent));
    expect(isFirefox).toBeTruthy();
  });

  test.use({ browserName: 'webkit' });

  test('webkit - basic navigation', async ({ page }) => {
    await page.goto('https://example.com');

    await expect(page).toHaveTitle(/Example Domain/);

    const isWebkit = /Safari/.test(await page.evaluate(() => navigator.userAgent));
    expect(isWebkit).toBeTruthy();
  });
});