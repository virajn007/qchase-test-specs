// Synced from QChase Automation Studio (Script ID: bc2b6579-ca25-44be-8244-7b5fb889a8af)
import { test, expect } from '@playwright/test';

test('DYN_1_6__OptionSet___Multi_Select', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Select "Partner" from the Customer Type dropdown.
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

  const selectEl = page.getByLabel("Customer Type");
  await expect(selectEl).toBeVisible();
  await selectEl.selectOption({ label: "Partner" }).catch(() => selectEl.selectOption("Partner"));

  // Step 3: Click the "Technology" tag chip.
  const technologyBtn = page.getByRole("button", { name: "Technology", exact: true });
  await expect(technologyBtn).toBeVisible();
  await technologyBtn.click({ force: true });

  // Step 4: Click the "Healthcare" tag chip.
  const healthcareBtn = page.getByRole("button", { name: "Healthcare", exact: true });
  await expect(healthcareBtn).toBeVisible();
  await healthcareBtn.click({ force: true });

  // Step 5: Click the Save button.
  const saveBtn = page.getByRole("button", { name: "Save", exact: true });
  await expect(saveBtn).toBeVisible();
  await saveBtn.click({ force: true });
});
