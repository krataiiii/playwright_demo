import { expect, type Locator, type Page } from "@playwright/test";

export class AlertPage {
  readonly page: Page;
  readonly alertButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.alertButton = page.getByRole("button", { name: "Simple Alert" });
  }

  async goto() {
    await this.page.goto("https://letcode.in/alert", { timeout: 60000 });
  }

  async clickButton() {
    await this.alertButton.click();
  }

  async verifyAlertText() {
      this.page.on("dialog", dialog => {
      const message = dialog.message();
      expect(message).toBe("xxxx");
      dialog.accept();
    });
  }
}
