import { test, expect } from '@playwright/test';

test.describe('Intelligent Assertions', () => {
  test('smart text matching', async ({ page }) => {
    await page.goto('https://example.com');

    const textContent = await page.locator('p').first().textContent();

    expect(textContent).toMatch(/example.*domain/i, 'Text should match pattern');

    const normalizedText = textContent?.toLowerCase().trim();
    expect(normalizedText).toContain('example');
  });

  test('semantic HTML validation', async ({ page }) => {
    await page.goto('https://example.com');

    const heading = page.getByRole('heading');

    await expect(heading).toBeVisible();

    const ariaLabel = await heading.getAttribute('aria-label');
    expect(ariaLabel).not.toBe('invalid');
  });

  test('context-aware element validation', async ({ page }) => {
    await page.goto('https://example.com');

    await test.step('validate page structure', async () => {
      const html = await page.content();

      expect(html).toContain('<!DOCTYPE html>');
      expect(html).toContain('<html');
      expect(html).toContain('</html>');
    });

    await test.step('validate semantic elements', async () => {
      const metaTags = await page.locator('meta').count();
      expect(metaTags).toBeGreaterThan(0);

      const titleTag = await page.locator('title').isVisible();
      expect(titleTag).toBeTruthy();
    });
  });
});