import { test, expect } from '@playwright/test';

test.describe('Self-Healing Test Framework', () => {
  test('robust locator strategy', async ({ page }) => {
    await page.goto('https://example.com');

    const strategies = [
      () => page.locator('text=Example Domain'),
      () => page.getByRole('paragraph'),
      () => page.locator('p').first(),
      () => page.locator('meta[property="og:title"]').first()
    ];

    let foundElement = null;
    for (const strategy of strategies) {
      try {
        foundElement = await strategy();
        if (await foundElement.isVisible()) break;
      } catch (e) {
        continue;
      }
    }

    expect(foundElement).not.toBeNull();
    await expect(foundElement).toBeVisible();
  });

  test('element recovery after dynamic changes', async ({ page }) => {
    await page.goto('https://example.com');

    const element = page.locator('p').first();

    await test.step('wait for element', async () => {
      await element.waitFor({ state: 'stable' });
    });

    await test.step('verify element content', async () => {
      const text = await element.textContent();
      expect(text).toContain('Example');
    });
  });
});