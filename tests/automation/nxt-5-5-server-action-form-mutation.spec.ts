// Synced from QChase Automation Studio (Script ID: 75ab40da-a308-4de4-8c5b-8af94f7669e4)
import { test, expect } from '@playwright/test';

test('NXT_5_5__Server_Action_Form_Mutation', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Type "Wireless Noise-Cancelling Headphones" into the Item Name field.
  // [AUTH] Automated login guard — injected by QChase (uses TestEnv credentials)
  const isLoginWallPresent = await page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').isVisible().catch(() => false);
  if (isLoginWallPresent) {
    const usernameField = page.locator('#user-name, #username, input[data-test="username"], input[name*="user" i]').first();
    const passwordField = page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').first();
    const submitButton = page.locator('#login-button, button[data-test="login-button"], input[data-test="login-button"], button[type="submit"], input[type="submit"]').first();
    if (TestEnv.USERNAME) await usernameField.fill(TestEnv.USERNAME).catch(() => {});
    if (TestEnv.PASSWORD) await passwordField.fill(TestEnv.PASSWORD).catch(() => {});
    if (await submitButton.isVisible().catch(() => false)) {
      await submitButton.click({ timeout: 5000 }).catch(() => {});
    } else {
      await passwordField.press('Enter').catch(() => {});
    }
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(1000);
  }

  const itemNameInput = page.getByLabel("Item Name");
  await itemNameInput.fill("Wireless Noise-Cancelling Headphones");

  // Step 3: Click the "Add Item" button.
  const addItemButton = page.getByRole("button", { name: "Add Item", exact: true });
  await addItemButton.click();

  // Step 4: Verify that "Wireless Noise-Cancelling Headphones" is visible.
  const elementElement = page.getByText('Wireless Noise-Cancelling Headphones', { exact: false });
  await expect(elementElement).toBeVisible();

  // Step 5: Verify that "Item added via Server Action mutation" is visible.
  const elementElement_5 = page.getByText('Item added via Server Action mutation', { exact: false });
  await expect(elementElement_5).toBeVisible();
});
