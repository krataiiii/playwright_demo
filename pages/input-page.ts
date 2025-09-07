import { expect, type Locator, type Page } from '@playwright/test';

export class InputPage {
  readonly page: Page;
  readonly fullNameTextField: Locator;

  constructor(page: Page) {
    this.page = page;
    this.fullNameTextField = page.getByRole('textbox', { name: 'Enter first & last name' });
  }

  async goto() {
    await this.page.goto('https://letcode.in/edit', { timeout: 60000 });
  }

  async verifyFullName(fullName: string) {
    await expect (this.fullNameTextField).toHaveValue(fullName);
  }

}