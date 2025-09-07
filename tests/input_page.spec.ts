import { test, expect } from "@playwright/test";
import { InputPage } from "../pages/input-page";
import TestData from "../test-data/inpud-data.json";

test.describe("Input page testing secnarion", () => {
  test("Input page", async ({ page }) => {
    let inputPage: InputPage;
    inputPage = new InputPage(page);

    test.beforeEach(async ({ page }) => {
      await inputPage.goto();
    });

    test.step("test step1", async () => {
      await expect(page).toHaveScreenshot("input_page.png");
    });

    test.step("test step2", async () => {
      await inputPage.fullNameTextField.fill(TestData.fullName);
      await inputPage.verifyFullName(TestData.fullName)
    });
  });
});
