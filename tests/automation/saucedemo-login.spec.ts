// Synced from QChase Automation Studio (Script ID: 4e8ebabc-b70f-4417-82eb-f9127110b923)
import { test, expect } from '@playwright/test';

test('Saucedemo_Login', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
                                          await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Enter 'standard_user' into the username field. (Expected: Username 'standard_user' is displayed in the username field.)
  const usernameInput = page.locator('[data-test="username"]');
                                          await expect(usernameInput).toBeVisible();
                                          await usernameInput.fill(TestEnv.USERNAME);

  // Step 3: Enter 'secret_sauce' into the password field. password field should show asterisk marks in the password input field
  const passwordInput = page.getByPlaceholder('password', { exact: false }).or(page.getByLabel('password', { exact: false })).or(page.locator(`input[id*="password" i], textarea[id*="password" i], input[name*="password" i], textarea[name*="password" i], input[placeholder*="password" i], textarea[placeholder*="password" i], [aria-label*="password" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'password' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
                                          await expect(passwordInput).toBeVisible();
                                          await passwordInput.fill(TestEnv.PASSWORD);

  // Step 4: Click the 'Login' button. (Expected: User is redirected to the inventory page (e.g., '/inventory.html').)
  const targetEl = page.getByRole('button', { name: 'Login', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Login\s*$/i })).or(page.getByRole('link', { name: 'Login', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Login\s*$/i })).or(page.getByText('Login', { exact: true })).first();
                                          await expect(targetEl).toBeVisible();
                                          await targetEl.click({ force: true });
});
