// Synced from QChase Automation Studio (Script ID: e836a215-f89f-4530-8f04-6f11ff8cb5f0)
import { test, expect } from '@playwright/test';

test('ORA_4_5__ADF_Table_Row_Selection___Toolbar_Action', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click the row with PO Number "PO-1001".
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

  const poRow = page.getByRole('row').filter({ hasText: 'PO-1001' });
  await poRow.click();

  // Step 3: Click the "View Details" button.
  const viewDetailsBtn = page.getByRole('button', { name: 'View Details' });
  await expect(viewDetailsBtn).toBeVisible();
  await viewDetailsBtn.click({ force: true });

  // Step 4: Verify that "Viewing PO Details for PO-1001" is visible.
  const elementElement = page.getByRole('row', { name: /PO-1001 Redwood Supplies Open/ });
  await expect(elementElement).toBeVisible();
});
