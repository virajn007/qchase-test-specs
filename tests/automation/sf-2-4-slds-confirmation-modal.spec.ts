// Synced from QChase Automation Studio (Script ID: b13c27ae-7152-4f8e-9fbc-95d60c18d696)
import { test, expect } from '@playwright/test';

test('SF_2_4__SLDS_Confirmation_Modal', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click the "Delete Opportunity" button.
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

    const deleteOpportunityBtn = page.getByRole('button', { name: 'Delete Opportunity', exact: true });
  await expect(deleteOpportunityBtn).toBeVisible();
  await deleteOpportunityBtn.click({ force: true });

  // Step 3: Verify that "Confirm Opportunity Deletion" is visible.
  const elementElement = page.getByText('Confirm Opportunity Deletion', { exact: true });
  await expect(elementElement).toBeVisible();

  // Step 4: Click the "Delete" button in the confirmation modal.
  const confirmationModal = page.getByRole('dialog');
  await confirmationModal.getByRole('button', { name: 'Delete', exact: true }).click();

  // Step 5: Verify that "Opportunity Deleted Successfully" is visible.
  const elementElement_5 = page.getByText('Opportunity Deleted Successfully', { exact: true });
  await expect(elementElement_5).toBeVisible();
});
