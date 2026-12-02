import { test, expect } from '@playwright/test';

test.describe('AI-Enhanced Dynamic Locators', () => {
  test('AI-powered element discovery', async ({ page }) => {
    await page.goto('https://example.com');

    const elements = await page.locator('p').all();

    for (const element of elements) {
      const isVisible = await element.isVisible();
      expect(isVisible).toBeTruthy();
    }
  });

  test('semantic role-based selection', async ({ page }) => {
    await page.goto('https://example.com');

    const paragraphs = await page.locator('role=paragraph').all();

    expect(paragraphs.length).toBeGreaterThan(0);

    const firstText = await paragraphs[0].textContent();
    expect(firstText).toBeDefined();
  });

  test('AI text-content based selection', async ({ page }) => {
    await page.goto('https://example.com');

    const textElements = await page.locator('text=Example').all();

    const matchingElement = textElements.find(el =>
      (await el.textContent()).toLowerCase().includes('example')
    );

    expect(matchingElement).toBeDefined();
  });
});