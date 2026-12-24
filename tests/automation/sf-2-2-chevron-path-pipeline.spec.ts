// Synced from QChase Automation Studio (Script ID: 9ec4adf5-a4a6-4b6f-b201-f3581fe80495)
import { test, expect } from '@playwright/test';

test('SF_2_2__Chevron_Path_Pipeline', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click the "Mark Stage as Complete" button.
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

  const markStageasCompleteBtn = page.getByRole('button', { name: 'Mark Stage' });
  await expect(markStageasCompleteBtn).toBeVisible();
  await markStageasCompleteBtn.click({ force: true });

  // Step 3: Verify that "Current Stage: Qualification" is visible.
  const elementElement = page.getByText('Current Stage: Qualification', { exact: true });
  await expect(elementElement).toBeVisible();

  // Step 4: Click the "Needs Analysis" stage in the path.
  const needsAnalysisBtn = page.locator('.slds-path__item, .bpf-stage, [data-id*="stage"], [class*="stage"], li').filter({ hasText: 'Needs Analysis' }).or(page.getByText('Needs Analysis', { exact: false })).first();
  await expect(needsAnalysisBtn).toBeVisible();
  await needsAnalysisBtn.click({ force: true });

  // Step 5: Verify that "Current Stage: NeedsAnalysis" is visible.
  const elementElement_5 = page.getByText('Current Stage: NeedsAnalysis', { exact: true });
  await expect(elementElement_5).toBeVisible();
});
