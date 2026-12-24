// Synced from QChase Automation Studio (Script ID: b60571c5-37e2-4e84-97b8-9fb88b088fd3)
import { test, expect } from '@playwright/test';

test('DYN_1_2__BPF_Chevron_Progression', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click the "2. Develop" stage in the business process flow.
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

  const _2DevelopBtn = page.getByRole('button', { name: '2. Develop', exact: true });
  await expect(_2DevelopBtn).toBeVisible();
  await _2DevelopBtn.click({ force: true });

  // Step 3: Type "$150,000" into the Budget Amount field.
  const inputElement = page.getByLabel('Budget Amount');
  await expect(inputElement).toBeVisible();
  await inputElement.fill('$150,000');
  await expect(inputElement).toHaveValue('$150,000');

  // Step 4: Click the "Next Stage" button.
  const nextStageBtn = page.getByRole('button', { name: 'Next Stage', exact: true });
  await expect(nextStageBtn).toBeVisible();
  await nextStageBtn.click({ force: true });

  // Step 5: Verify that "Current Stage: Develop" is visible.
  const elementElement = page.getByText('Current Stage: Develop', { exact: true });
  await expect(elementElement).toBeVisible();
});
