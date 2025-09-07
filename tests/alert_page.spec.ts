import { test, expect } from "@playwright/test";
import { AlertPage } from "../pages/alert-dialog";

test.describe("Alert page tests", () => {
  let alert: AlertPage;

  test.beforeEach(async ({ page }) => {
    alert = new AlertPage(page);
    await alert.goto();
  });

  test("Select option and verify", async () => {
    await alert.clickButton();
    // await alert.verifyAlertText();
  });
});
