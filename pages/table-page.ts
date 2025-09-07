import { expect, type Locator, type Page } from '@playwright/test';

export class TablePage {
  readonly page: Page;
  readonly title: Locator;
  readonly shoppingTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByRole('heading', { name: 'Table' });
    this.shoppingTable = page.locator('#shopping');
  }

  async goto() {
    await this.page.goto('https://letcode.in/table');
    await expect(this.title).toBeVisible();
  }

  async verifyPriceInRow(rowIndex: number, expectedPrice: string) {
    const priceCell = this.shoppingTable.locator('tbody tr').nth(rowIndex).locator('td').nth(1);
    await expect(priceCell).toHaveText(expectedPrice);
  }

  async verifyPriceByProductName(productName: string, expectedPrice: string) {
    const row = this.shoppingTable.locator('tbody tr').filter({ hasText: productName });
    const priceCell = row.locator('td').nth(1);
    await expect(priceCell).toHaveText(expectedPrice);
  }

  async getAllPrices() {
    return await this.shoppingTable.locator('tbody tr td:nth-child(2)').allTextContents();
  }

  async verifyTableIsVisible() {
    await expect(this.shoppingTable).toBeVisible();
  }
}