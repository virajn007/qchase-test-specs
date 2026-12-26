import { test, expect } from '@playwright/test';

test.describe('Login Sample', () => {
  test('Login Sample', async ({ page }) => {
    // Step 0: Navigate to target application
    await page.goto(process.env.BASE_URL || '/');

    // Step 1: Enter standard_user into the username field
    var usernameInput = page.locator('[data-test="username"]');
    await expect(usernameInput).toBeVisible();
    await usernameInput.fill((process.env.TEST_USERNAME || ''));
    await expect(usernameInput).toHaveValue('standard_user');
    await usernameInput.click({ force: true });

    // Step 2: Enter secret_sauce into the password field.
    const passwordInput = page.getByPlaceholder('Password');
    await expect(passwordInput).toBeVisible();
    await passwordInput.fill((process.env.TEST_PASSWORD || ''));
    await expect(passwordInput).toHaveValue('secret_sauce');

    // Step 3: Click on the Login button.
    const loginBtn = page.getByRole('button', { name: 'Login' });
    await expect(loginBtn).toBeVisible();
    await loginBtn.click({ force: true });

    // Step 4: Verify whether the user is navigated to the Inventory page.
    await expect(page).toHaveURL(/.*inventory.html/);
  });
});
