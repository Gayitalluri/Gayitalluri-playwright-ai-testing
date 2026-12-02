import { test, expect } from '@playwright/test';

test.describe('Performance & AI Testing', () => {
  test('page load performance', async ({ page }) => {
    const startTime = Date.now();

    await page.goto('https://example.com');

    const loadTime = Date.now() - startTime;

    expect(loadTime).toBeLessThan(5000);

    await test.info().attach('load-time', { body: `Page loaded in ${loadTime}ms` });
  });

  test('element interaction speed', async ({ page }) => {
    await page.goto('https://example.com');

    const startTime = Date.now();
    await page.locator('p').first().isVisible();
    const interactionTime = Date.now() - startTime;

    expect(interactionTime).toBeLessThan(2000);
  });

  test('memory usage monitoring', async ({ page }) => {
    await page.goto('https://example.com');

    const metrics = await page.evaluate(() => {
      return {
        used: performance.memory.usedJSHeapSize,
        total: performance.memory.totalJSHeapSize,
        limit: performance.memory.jsHeapSizeLimit
      };
    });

    expect(metrics.used).toBeLessThan(metrics.total * 0.8);
  });
});