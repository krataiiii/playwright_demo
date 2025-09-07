import { expect, type Locator, type Page } from "@playwright/test";

export class DropdownPage {
  readonly page: Page;
  readonly dropDown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dropDown = page.locator("#fruits");
  }

  async goto() {
    await this.page.goto("https://letcode.in/dropdowns", { timeout: 60000 });
  }

  async selectValue(index: number) {
    await this.dropDown.selectOption({ index });

  }

  async verifySelectedValue(expectedValue: string) {
    const selectedText = await this.dropDown.locator('option:checked').textContent();
    expect(selectedText).toBe(expectedValue);
  }

  async verifyAllOptions(expectedOptions: string[]) {
    const options = await this.dropDown.locator("option").allTextContents();
    expect(options).toEqual(expectedOptions);
  }

  async verifyMessage(expectedMessage: string) {
    expect(this.page.getByText('You have selected Mango')).toHaveText(expectedMessage);
  }
}
