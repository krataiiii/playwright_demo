import { expect, type Locator, type Page } from '@playwright/test';

export class ButtonPage {
  readonly page: Page;
  readonly titlePageName: Locator;

  constructor(page: Page) {
    this.page = page;
    this.titlePageName = page.getByRole('heading', { name: 'Button', exact: true });
  }

  async goto() {
    await this.page.goto('https://letcode.in/button', { timeout: 60000 });
  }

   async verifyText(expectedText: string) {
    await expect(this.titlePageName).toHaveText(expectedText);
  }

}