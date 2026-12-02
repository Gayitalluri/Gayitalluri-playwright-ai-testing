import { test, expect } from '@playwright/test';

export const AI_TEST_FIXTURES = {
  testUrls: [
    'https://example.com',
    'https://httpbin.org/get',
    'https://httpbin.org/status/200'
  ],

  testSelectors: {
    primary: 'p',
    heading: 'h1',
    link: 'a',
    button: 'button'
  },

  testTimeouts: {
    short: 5000,
    medium: 10000,
    long: 30000
  }
};

export const createAITestContext = (page, options = {}) => {
  return {
    page,
    async smartClick(selector) {
      try {
        await page.locator(selector).click({ timeout: 5000 });
      } catch (error) {
        const fallback = await this.findAIElement(selector);
        await page.locator(fallback).click();
      }
    },

    async findAIElement(selector) {
      const alternatives = {
        '._invalid_': '[data-testid="fallback"]',
        'button': 'button[type="submit"]',
        'input': 'input[name="query"]'
      };

      return alternatives[selector] || selector;
    },

    async verifyPageIntegrity() {
      const html = await page.content();
      return html.includes('<!DOCTYPE html>') && html.includes('</html>');
    },

    ...options
  };
};

export const testData = {
  generateUniqueEmail() {
    return `test-${Date.now()}@example.com`;
  },

  generateRandomString(length = 10) {
    return Array.from({ length }, () =>
      Math.random().toString(36)[2]
    ).join('');
  }
};