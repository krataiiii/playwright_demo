import { test, expect, type Page } from "@playwright/test";
import { TablePage } from "../pages/table-page";

test.describe("table scenario", async () => {
  let tablePage: TablePage;

  test.beforeEach(async ({ page }) => {
    tablePage = new TablePage(page);
    await tablePage.goto();
  });

  test("Verify simple table", async ({ }) => {
    await tablePage.verifyTableIsVisible();
  });

  test("Verify price in specific row", async ({ }) => {
    await tablePage.verifyPriceInRow(0, '150');
  });

  test("Verify price by product name", async ({ }) => {
    await tablePage.verifyPriceByProductName('Corn', '480');
  });

  test("Print all prices", async ({ }) => {
    let prices = await tablePage.getAllPrices();
    console.log(prices);
  });
});