// Synced from QChase Automation Studio (Script ID: 92b8f0b4-0db6-4dfe-a3b2-5758cf068958)
import { test, expect } from '@playwright/test';

test('Login_Sample', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

  // Step 1: Enter standard_user into the username field
  var usernameInput = page.locator('[data-test="username"]');
        await expect(usernameInput).toBeVisible();
        await usernameInput.fill(TestEnv.USERNAME);
        await expect(usernameInput).toHaveValue('standard_user');
        await usernameInput.click({ force: true });

  // Step 2: Enter secret_sauce into the password field.
  const passwordInput = page.getByPlaceholder('Password');
      await expect(passwordInput).toBeVisible();
      await passwordInput.fill(TestEnv.PASSWORD);
      await expect(passwordInput).toHaveValue('secret_sauce');

  // Step 3: Click on the Login button.
  const loginBtn = page.getByRole('button', { name: 'Login' });
      await expect(loginBtn).toBeVisible();
      await loginBtn.click({ force: true });

  // Step 4: Verify whether the user is navigated to the Inventory page.
  await expect(page).toHaveURL(/.*inventory.html/);
});
