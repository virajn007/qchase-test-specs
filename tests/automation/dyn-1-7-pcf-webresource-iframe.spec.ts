// Synced from QChase Automation Studio (Script ID: 7e846da4-4e2d-46e8-a9a6-cb1a442dbbc1)
import { test, expect } from '@playwright/test';

test('DYN_1_7__PCF_WebResource_Iframe', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Type "QChase Enterprise Testing" into the PCF Parameter field.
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

  const pcfParameter = page.getByLabel('PCF Parameter');
  await expect(pcfParameter).toBeVisible();
  await pcfParameter.fill('QChase Enterprise Testing');

  // Step 3: Click the "Update PCF" button.
  const updatePcfButton = page.getByRole('button', { name: 'Update PCF', exact: true });
  await expect(updatePcfButton).toBeVisible();
  await updatePcfButton.click();

  // Step 4: Verify that "PCF Updated!" is visible.
  const elementElement = page.getByText('PCF Updated!', { exact: true });
  await expect(elementElement).toBeVisible();
});
