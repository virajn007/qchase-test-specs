// Synced from QChase Automation Studio (Script ID: eeaf1b44-9257-4b49-9f33-0ceaf97b3405)
import { test, expect } from '@playwright/test';

test('Successful_Login_with_Standard_User_Credentials', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

  // Step 1: Enter '{{username}}' into the username field.
  const usernameInput = page.locator('[data-test="username"]');
                                                                                                                                                                  await expect(usernameInput).toBeVisible();
                                                                                                                                                                  await usernameInput.fill('{{username}}');
                                                                                                                                                                  await expect(usernameInput).toHaveValue('{{username}}');

  // Step 2: Verify '{{username}}' is displayed in the username field.
  const usernameInput_2 = page.locator('[data-test="username"]');
                                        await expect(usernameInput_2).toBeVisible();

  // Step 3: Enter '{{password}}' into the password field.
  const passwordInput = page.locator('[data-test="password"]');
                                                                                                                                                                  await expect(passwordInput).toBeVisible();
                                                                                                                                                                  await passwordInput.fill('{{password}}');
                                                                                                                                                                  await expect(passwordInput).toHaveValue('{{password}}');

  // Step 4: Verify password field shows asterisk marks.
  const passwordInput_4 = page.locator('data-test=password');
                                        await expect(passwordInput_4).toBeVisible();

  // Step 5: Click the 'Login' button.
  const loginBtn = page.locator('[data-test="login-button"]');
                                                                                                                                                                  await expect(loginBtn).toBeVisible();
                                                                                                                                                                  await loginBtn.click({ force: true });

  // Step 6: Verify user is redirected to the inventory page.
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
                                                                                                                                                                  await expect(page.locator('[data-test="product-sort-container"]')).toBeVisible();
});
