// Synced from QChase Automation Studio (Script ID: 15a7db7f-9652-4cac-8d22-3b716d8188c9)
import { test, expect } from '@playwright/test';

test('ORA_4_1__ADF_Prefix_Stripping', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Type "PO-99120" into the Purchase Order field.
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

    const purchaseOrderField = page.getByLabel("Purchase Order");
  await purchaseOrderField.fill("PO-99120");

  // Step 3: Click the "Submit Order" button.
  const submitOrderBtn = page.getByRole("button", { name: "Submit Order" });
  await expect(submitOrderBtn).toBeVisible();
  await submitOrderBtn.click({ force: true });

  // Step 4: Verify that "Order Submitted to Oracle Fusion" is visible.
  const elementElement = page.getByText("Order Submitted to Oracle Fusion", { exact: true });
  await expect(elementElement).toBeVisible();
});
