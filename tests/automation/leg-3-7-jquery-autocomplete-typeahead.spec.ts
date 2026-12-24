// Synced from QChase Automation Studio (Script ID: 2f0549cb-c7d2-4e4a-8ff2-2222f3227fb7)
import { test, expect } from '@playwright/test';

test('LEG_3_7__jQuery_Autocomplete_Typeahead', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Type "New" into the City input.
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

  const cityElement = page.getByLabel("City");
  await expect(cityElement).toBeVisible();
  await cityElement.fill('New');
  await expect(cityElement).toHaveValue('New');

  // Step 3: Click "New York" in the autocomplete list.
  const newYorkBtn = page.getByText('New York', { exact: true });
  await expect(newYorkBtn).toBeVisible();
  await newYorkBtn.click({ force: true });

  // Step 4: Verify that City has value "New York".
  await expect(cityElement).toBeVisible();
  await expect(cityElement).toHaveValue('New York');
});
