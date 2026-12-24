// Synced from QChase Automation Studio (Script ID: af2e2f79-7f33-4c49-bde5-0743a0331742)
import { test, expect } from '@playwright/test';

test('LEG_3_9__jQuery_UI_Draggable_Modal_Dialog', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click the "Open jQuery UI Dialog" button.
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

  const openjQueryUIDialogBtn = page.getByRole('button', { name: 'Open jQuery UI Dialog', exact: true }).or(page.locator('#btnOpenDialog')).first();
  await expect(openjQueryUIDialogBtn).toBeVisible();
  await openjQueryUIDialogBtn.click({ force: true });

  // Step 3: Verify that "Legacy Confirmation Dialog" is visible.
  const modalElement = page.getByText('Legacy Confirmation Dialog', { exact: true });
  await expect(modalElement).toBeVisible();

  // Step 4: Click the "Confirm" button in the dialog.
  const confirmElement = page.getByRole('button', { name: 'Confirm', exact: true });
  await expect(confirmElement).toBeVisible();
  await confirmElement.click({ force: true });

  // Step 5: Verify that "jQuery UI Dialog Confirmed" is visible.
  const modalElement_5 = page.getByText('jQuery UI Dialog Confirmed', { exact: true });
  await expect(modalElement_5).toBeVisible();
});
