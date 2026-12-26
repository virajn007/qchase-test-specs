import { test, expect } from '@playwright/test';

test.describe('BES-6.5: Hamburger Drawer & App State Reset', () => {
  test('BES-6.5: Hamburger Drawer & App State Reset', async ({ page }) => {
    // Step 1: Navigate to the test environment.
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Type "standard_user" into the Username field.
    const usernameInput = page.getByLabel('Username').or(page.locator('[data-test="username"]')).first();
    await usernameInput.fill((process.env.TEST_USERNAME || ''));

    // Step 3: Type "secret_sauce" into the Password field.
    const passwordInput = page.getByLabel('Password').or(page.locator('[data-test="password"]')).first();
    await passwordInput.fill((process.env.TEST_PASSWORD || ''));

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
});
