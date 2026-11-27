
import { expect } from '@playwright/test';

export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigate(url) {
    await this.page.goto(url);
  }

  async click(locator) {
    await locator.click();
  }

  async fill(locator, value) {
    await locator.fill(value);
  }

  async selectFromDropdown(buttonLocator, optionLocator) {
    await buttonLocator.click();
    await optionLocator.click();
  }

  async verifyVisible(locator) {
    await expect(locator).toBeVisible();
  }

  async wait(milliseconds) {
    await this.page.waitForTimeout(milliseconds);
  }
}
