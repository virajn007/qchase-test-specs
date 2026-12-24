// Synced from QChase Automation Studio (Script ID: 7e59397c-9e8d-4e44-8866-2b9e5006cbab)
import { test, expect } from '@playwright/test';

test('LEG_3_10__Legacy_Nested_WebForm_Iframe_Piercing', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click the "Perform Frame Action" button inside the legacy inner frame.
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

      const performFrameActionButton = page.frameLocator('iframe[name="legacyInnerFrame"]').getByRole('button', { name: 'Perform Frame Action' });
  await performFrameActionButton.click();

  // Step 3: Verify that "Inner Frame Action Completed!" is visible.
  const frameElement = page.frameLocator('iframe[name="legacyInnerFrame"]').getByText('Inner Frame Action Completed!', { exact: true });
  await expect(frameElement).toBeVisible();
});
