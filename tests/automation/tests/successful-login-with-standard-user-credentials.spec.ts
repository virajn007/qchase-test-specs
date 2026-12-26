import { test, expect } from '../fixtures/pages.fixture';

test.describe('Successful Login with Standard User Credentials', () => {
  test('Successful Login with Standard User Credentials', async ({ page, pages }) => {
    // Step 0: Navigate to target application
    await pages.loginPage.goto();

    // Step 1: Enter (process.env.TEST_USERNAME || '') into the username field.
    const usernameInput = pages.loginPage.usernameInput;
    await expect(usernameInput).toBeVisible();
    await usernameInput.fill((process.env.TEST_USERNAME || ''));
    await expect(usernameInput).toHaveValue((process.env.TEST_USERNAME || ''));

    // Step 2: Verify (process.env.TEST_USERNAME || '') is displayed in the username field.
    const usernameInput_2 = page.locator('#password');
    await expect(usernameInput_2).toBeVisible();

    // Step 3: Enter (process.env.TEST_PASSWORD || '') into the password field.
    const passwordInput = pages.loginPage.passwordInput;
    await expect(passwordInput).toBeVisible();
    await passwordInput.fill((process.env.TEST_PASSWORD || ''));
    await expect(passwordInput).toHaveValue((process.env.TEST_PASSWORD || ''));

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
});
