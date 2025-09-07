import { test, expect } from "@playwright/test";
import { DropdownPage } from "../pages/dropdown-page";

test.describe("Button page tests", () => {
  let dropdown: DropdownPage;

  test.beforeEach(async ({ page }) => {
    dropdown = new DropdownPage(page);
    await dropdown.goto();
  });

  test("Select option and verify", async () => {
    await dropdown.selectValue(2);
    await dropdown.verifySelectedValue("Mango");
    await dropdown.verifyAllOptions([
      "Select Fruit",
      "Apple",
      "Mango",
      "Orange",
      "Banana",
      "Pine Apple",
    ]);
    await dropdown.verifyMessage("You have selected Mango");
  });
});
