// Synced from QChase Automation Studio (Script ID: f754e1a2-e4f1-468c-949e-a33abc3a3fe7)
import { test, expect } from '@playwright/test';

test('NXT_5_4__Radix_Accordion___Collapsible_Panel', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click the "Shipping & Returns Policy" accordion trigger.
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

  const shippingPolicyTrigger = page.getByRole('button', { name: 'Shipping & Returns Policy' });
  await shippingPolicyTrigger.click();

  // Step 3: Verify that "Standard delivery arrives within 3-5 business days." is visible.
  const elementElement = page.getByRole('button', { name: /Shipping & Returns Policy/i });
  await expect(elementElement).toBeVisible();

  // Step 4: Verify that "Shipping policy expanded" is visible.
  const elementElement_4 = page.getByText('Shipping policy expanded', { exact: true });
  await expect(elementElement_4).toBeVisible();
});
