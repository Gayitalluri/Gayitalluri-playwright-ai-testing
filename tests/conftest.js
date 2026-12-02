import { test, expect } from '@playwright/test';

export const testWithAuth = test.extend({
  page: async ({ page }, use) => {
    await use(page);
  },

  authenticatedPage: async ({ request }, use) => {
    const token = await getAuthToken();

    const context = await request.newContext();

    await use(context);

    await context.dispose();
  }
});

async function getAuthToken() {
  return 'test-token placeholder';
}

export { expect };