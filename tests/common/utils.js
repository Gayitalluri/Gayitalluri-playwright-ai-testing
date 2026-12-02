import { test, expect } from '@playwright/test';

export const AI_UTILS = {
  async waitForAIElement(page, selector, options = {}) {
    const {
      timeout = 10000,
      state = 'visible',
      retries = 3
    } = options;

    for (let i = 0; i < retries; i++) {
      try {
        await page.locator(selector).waitFor({ state, timeout });
        return true;
      } catch (error) {
        if (i === retries - 1) throw error;
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }

    return false;
  },

  async intelligentScreenshot(page, name, options = {}) {
    const {
      fullPage = true,
      animations = 'disabled',
      threshold = 0.1
    } = options;

    await expect(page).toHaveScreenshot(`${name}.png`, {
      fullPage,
      animations,
      threshold
    });
  },

  async validateElementPosition(page, selector) {
    const box = await page.locator(selector).boundingBox();

    return {
      x: box.x,
      y: box.y,
      width: box.width,
      height: box.height,
      isValid: box.width > 0 && box.height > 0
    };
  },

  async extractSemanticText(page, selector) {
    const text = await page.locator(selector).textContent();

    return {
      raw: text,
      normalized: text?.toLowerCase().trim(),
      words: text?.split(/\s+/).filter(w => w.length > 0)
    };
  }
};