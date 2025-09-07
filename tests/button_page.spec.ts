import { test, expect } from '@playwright/test';
import { ButtonPage } from '../pages/button-page';

test.describe('Button page tests', () => {
  let button: ButtonPage;

  test.beforeEach(async ({ page }) => {
    button = new ButtonPage(page);
    await button.goto();
  });

  test('Verify title', async () => {
    await button.verifyText('Button');
  });
});
