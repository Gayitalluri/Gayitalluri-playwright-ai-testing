import { test as base } from '@playwright/test';

export const test = base.extend({
  page: async ({ page }, use) => {
    await use(page);
  },

  aiLocator: async ({ page }, use) => {
    const aiLocator = {
      async findByText(pattern, options = {}) {
        const locator = page.getByText(pattern, options);
        await locator.waitFor({ state: 'visible' });
        return locator;
      },

      async findByRole(role, name, options = {}) {
        return page.getByRole(role, { name, ...options });
      },

      async smartClick(selector) {
        try {
          const element = page.locator(selector);
          await element.waitFor({ state: 'visible', timeout: 5000 });
          await element.click();
        } catch (error) {
          const fallbackSelector = await this.findFallbackSelector(selector);
          await page.locator(fallbackSelector).click();
        }
      },

      async findFallbackSelector(selector) {
        return selector.replace('._', '[data-testid="');
      }
    };
    await use(aiLocator);
  }
});