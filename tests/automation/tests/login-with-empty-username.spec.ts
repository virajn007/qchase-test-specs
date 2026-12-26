import { test, expect } from '@playwright/test';

test.describe('Login with Empty Username', () => {
  test('Login with Empty Username', async ({ page }) => {
    // Step 0: Navigate to target application
    await page.goto(process.env.BASE_URL || '/');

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
});
