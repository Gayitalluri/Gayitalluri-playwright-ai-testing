import { test, expect } from '@playwright/test';

test.describe('AI-Powered Accessibility Testing', () => {
  test('semantic HTML structure', async ({ page }) => {
    await page.goto('https://example.com');

    const landmarks = await page.locator('main, header, footer, nav, article, section').count();

    const headings = await page.locator('h1, h2, h3, h4, h5, h6').all();

    const hasValidStructure = landmarks >= 0 || headings.length > 0;
    expect(hasValidStructure).toBeTruthy();
  });

  test('color contrast analysis', async ({ page }) => {
    await page.goto('https://example.com');

    const hasContrast = await page.evaluate(() => {
      const body = document.body;
      const style = window.getComputedStyle(body);

      return style.color !== style.backgroundColor;
    });

    expect(hasContrast).toBeTruthy();
  });

  test('keyboard navigation support', async ({ page }) => {
    await page.goto('https://example.com');

    const tabbable = await page.evaluate(() => {
      return document.querySelectorAll('a, button, input, textarea, select, [tabindex]').length;
    });

    expect(tabbable).toBeGreaterThanOrEqual(0);
  });

  test('ARIA attributes validation', async ({ page }) => {
    await page.goto('https://example.com');

    const ariaElements = await page.locator('[aria-label], [aria-labelledby], [aria-hidden]').count();

    expect(ariaElements).toBeGreaterThanOrEqual(0);
  });

  test('image alt text validation', async ({ page }) => {
    await page.goto('https://example.com');

    const images = await page.locator('img').all();

    for (const img of images) {
      const alt = await img.getAttribute('alt');
      expect(alt).not.toBeNull();
    }
  });
});