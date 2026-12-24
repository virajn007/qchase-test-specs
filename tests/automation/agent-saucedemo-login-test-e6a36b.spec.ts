// Synced from QChase Automation Studio (Script ID: e6a36bca-2a90-4f4b-b678-1e1ffc039dc6)
import { test, expect } from '@playwright/test';

test('Agent_SauceDemo_Login_Test', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to target environment
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Verify the Products title is visible on the dashboard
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

      await expect(page.locator('[data-test="title"]')).toHaveText('Products');
});
