import { test, expect } from '@playwright/test';

test.describe('Verify Swag Labs Login Authenticator', () => {
  test('Verify Swag Labs Login Authenticator', async ({ page }) => {
    // Step 1: [NAVIGATE] Navigate to 'https://www.saucedemo.com'
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: [TYPE] Enter (process.env.TEST_USERNAME || '') into the Username field
    const usernameInput = page.locator('#user-name');
    await expect(usernameInput).toBeVisible();
    await usernameInput.fill((process.env.TEST_USERNAME || ''));
    await expect(usernameInput).toHaveValue((process.env.TEST_USERNAME || ''));

    // Step 3: [TYPE] Enter (process.env.TEST_PASSWORD || '') into the Password field
    const passwordInput = page.locator('#password');
    await expect(passwordInput).toBeVisible();
    await passwordInput.fill((process.env.TEST_PASSWORD || ''));
    await expect(passwordInput).toHaveValue((process.env.TEST_PASSWORD || ''));
  });
});
