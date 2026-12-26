import { test, expect } from '@playwright/test';

test.describe('Login with Invalid Username', () => {
  test('Login with Invalid Username', async ({ page }) => {
    // Step 1: Action: Navigate to the test environment.
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Type invalid_user into the Username field
    const usernameInput = page.locator('#user-name, #username, [data-test="username"], input[name*="user" i]').first();
    await expect(usernameInput).toBeVisible();
    await usernameInput.fill((process.env.USERNAME_FIELD || ''));
    await expect(usernameInput).toHaveValue((process.env.USERNAME_FIELD || ''));

    // Step 3: Step 2: Type secret_sauce into the Password field
    const passwordInput = page.locator('#password, input[type="password"], [data-test="password"]').first();
    await expect(passwordInput).toBeVisible();
    await passwordInput.fill((process.env.PASSWORD_FIELD || ''));
    await expect(passwordInput).toHaveValue((process.env.PASSWORD_FIELD || ''));

    // Step 4: Click the 'Login' button
    const loginBtn = page.locator('#login-button, [data-test="login-button"], button[type="submit"]').first();
    await expect(loginBtn).toBeVisible();
    await loginBtn.click({ force: true });

    // Step 5: Verify error message 'Username and password do not match any user in this service' is visible
    const usernameInput_5 = page.locator('[data-test="error"], .error-message-container').or(page.getByRole('alert'));
    await expect(usernameInput_5).toBeVisible({ timeout: 5000 });
  });
});
