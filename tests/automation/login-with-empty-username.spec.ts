// Synced from QChase Automation Studio (Script ID: 59cbfbd2-4bf8-4749-abf6-e035473a2587)
import { test, expect } from '@playwright/test';

test('Login_with_Empty_Username', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

  // Step 1: Verify that the username field is empty.
  const usernameInput = page.locator('#user-name');
  await expect(usernameInput).toBeVisible();

  // Step 2: Type 'secret_sauce' into the password field.
  const passwordInput = page.locator('#password');
  await expect(passwordInput).toBeVisible();
  await passwordInput.fill('secret_sauce');
  await expect(passwordInput).toHaveValue('secret_sauce');

  // Step 3: Click the 'Login' button.
  const loginBtn = page.locator('#login-button');
  await expect(loginBtn).toBeVisible();
  await loginBtn.click({ force: true });

  // Step 4: Verify that the error message "Username is required" is displayed.
  await expect(page.locator('[data-test="error"]')).toBeVisible();
  await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username is required');

  // Step 5: Verify that the user remains on the login page.
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page.locator('#user-name')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();
  await expect(page.locator('#login-button')).toBeVisible();
});
