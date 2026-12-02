import { test, expect } from '@playwright/test';

test.describe('AI-Enhanced Error Handling', () => {
  test('graceful error recovery', async ({ page }) => {
    await page.goto('https://example.com');

    let errorCount = 0;

    page.on('error', (error) => {
      console.error('Page error:', error);
      errorCount++;
    });

    await page.waitForLoadState('networkidle');

    expect(errorCount).toBeLessThan(5);
  });

  test('element not found fallback', async ({ page }) => {
    await page.goto('https://example.com');

    try {
      await page.locator('.nonexistent-element-12345').click({ timeout: 1000 });
      expect.fail('Should have thrown an error');
    } catch (error) {
      expect(error.message).toContain('Locator');
    }

    const fallbackElement = await page.locator('p').first();
    await expect(fallbackElement).toBeVisible();
  });

  test('network failure resilience', async ({ page }) => {
    await page.route('**/*.png', route => route.abort());

    await page.goto('https://example.com');

    await expect(page.locator('p')).toContainText(/example/i);
  });
});