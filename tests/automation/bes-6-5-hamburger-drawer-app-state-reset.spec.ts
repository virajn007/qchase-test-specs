// Synced from QChase Automation Studio (Script ID: 7fcf8d51-6da2-4beb-be4b-02d7660fe45f)
import { test, expect } from '@playwright/test';

test('BES_6_5__Hamburger_Drawer___App_State_Reset', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Type "standard_user" into the Username field.
  const usernameInput = page.getByLabel('Username').or(page.locator('[data-test="username"]')).first();
  await usernameInput.fill(TestEnv.USERNAME);

  // Step 3: Type "secret_sauce" into the Password field.
  const passwordInput = page.getByLabel('Password').or(page.locator('[data-test="password"]')).first();
  await passwordInput.fill(TestEnv.PASSWORD);

  // Step 4: Click the Login button.
  const loginBtn = page.getByRole('button', { name: 'Login' });
  await expect(loginBtn).toBeVisible();
  await loginBtn.click({ force: true });

  // Step 5: Click the "Open Menu" button.
  const openMenuBtn = page.getByRole('button', { name: 'Open Menu' });
  await expect(openMenuBtn).toBeVisible();
  await openMenuBtn.click({ force: true });

  // Step 6: Click the "Reset App State" menu item.
  const resetAppStateBtn = page.getByRole('button', { name: 'Reset App State' });
  await expect(resetAppStateBtn).toBeVisible();
  await resetAppStateBtn.click({ force: true });

  // Step 7: Click the "Close Menu" button.
  const closeMenuBtn = page.getByRole('button', { name: 'Close Menu' });
  await expect(closeMenuBtn).toBeVisible();
  await closeMenuBtn.click({ force: true });
});
