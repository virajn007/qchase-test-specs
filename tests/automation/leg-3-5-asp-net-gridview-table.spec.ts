// Synced from QChase Automation Studio (Script ID: e86e427d-c1fc-49f0-94ec-ae7e8cb398fb)
import { test, expect } from '@playwright/test';

test('LEG_3_5__ASP_NET_GridView_Table', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Type "Acme" into the Search Term field.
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

    const searchTermField = page.getByLabel('Search Term');
  await searchTermField.fill('Acme');

  // Step 3: Click the "ID ▲" table header link.
  const iDBtn = page.getByRole('link', { name: 'ID ▲', exact: true });
  await expect(iDBtn).toBeVisible();
  await iDBtn.click({ force: true });

  // Step 4: Verify that "Acme Corp" is visible in the customer table.
  const elementElement = page.getByRole('table').getByText('Acme Corp', { exact: true });
  await expect(elementElement).toBeVisible();
});
