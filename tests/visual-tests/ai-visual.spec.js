import { test, expect } from '@playwright/test';

test.describe('AI Visual Testing Suite', () => {
  test('detect layout changes', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('https://example.com');

    await expect(page).toHaveScreenshot('ai-layout-test.png', {
      animations: 'disabled',
      fullPage: true,
      threshold: 0.05
    });
  });

  test('element positioning analysis', async ({ page }) => {
    await page.goto('https://example.com');

    const headingBox = await page.locator('p').first().boundingBox();
    expect(headingBox).toBeDefined();

    expect(headingBox.width).toBeGreaterThan(0);
    expect(headingBox.height).toBeGreaterThan(0);
  });

  test('color scheme validation', async ({ page }) => {
    await page.goto('https://example.com');

    const bgColor = await page.evaluate(() => {
      return window.getComputedStyle(document.body).backgroundColor;
    });

    expect(bgColor).toBeDefined();
  });
});