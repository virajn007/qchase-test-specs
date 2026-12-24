// Synced from QChase Automation Studio (Script ID: 1dbd06a7-63f7-43a8-986e-cb0ae414e3ff)
import { test, expect } from '@playwright/test';

test('SF_2_6__Global_Search_Typeahead_Combobox', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Type "Acme" into the "Search Salesforce..." field.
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

    const searchField = page.getByPlaceholder('Search Salesforce...');
  await searchField.fill('Acme');

  // Step 3: Click the "Acme Global Opportunity" search result.
  const searchInput = page.getByText('Acme Global Opportunity', { exact: true });
  await expect(searchInput).toBeVisible();
  await searchInput.click({ force: true });

  // Step 4: Verify that "Selected: Acme Global Opportunity" is visible.
  const elementElement = page.getByText('Selected: Acme Global Opportunity', { exact: true });
  await expect(elementElement).toBeVisible();
});
