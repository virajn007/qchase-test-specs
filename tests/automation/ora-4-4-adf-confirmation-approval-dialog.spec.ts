// Synced from QChase Automation Studio (Script ID: 9f955ed8-7311-4977-970b-53d395ffd1f7)
import { test, expect } from '@playwright/test';

test('ORA_4_4__ADF_Confirmation___Approval_Dialog', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click the "Open Approval Dialog" button.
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

    const openApprovalDialogBtn = page.getByRole('button', { name: 'Open Approval Dialog', exact: true });
  await expect(openApprovalDialogBtn).toBeVisible();
  await openApprovalDialogBtn.click({ force: true });

  // Step 3: Verify that "Oracle Approval Dialog" is visible.
  const modalElement = page.getByText('Oracle Approval Dialog', { exact: true });
  await expect(modalElement).toBeVisible();

  // Step 4: Click the "Approve PO" button.
  const approvePOBtn = page.getByRole('button', { name: 'Approve PO', exact: true });
  await expect(approvePOBtn).toBeVisible();
  await approvePOBtn.click({ force: true });

  // Step 5: Verify that "PO-99120 Approved Successfully" is visible.
  const elementElement = page.getByText('PO-99120 Approved Successfully', { exact: true });
  await expect(elementElement).toBeVisible();
});
