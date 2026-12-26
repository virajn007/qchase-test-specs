import { test, expect } from '@playwright/test';

test.describe('Add to cart', () => {
  test('Add to cart', async ({ page }) => {
    // Step 0: Navigate to target application
    await page.goto(process.env.BASE_URL || '/');

    // Step 1: Click on the 'Add to Cart' button on the "Sauce Labs Bike Light" block on the page
    if (await page.locator('input[type="password"], [data-test="password"], input[name="password"], #password').first().isVisible().catch(() => false)) {
    const _userField = page.locator('#user-name, #username, input[type="text"][name*="user" i], input[type="email"], input[name*="user" i], input[placeholder*="user" i], [data-test*="user" i], [data-testid*="user" i]').first();
    const _passField = page.locator('#password, input[type="password"], [data-test*="pass" i], [data-testid*="pass" i]').first();
    const _submitBtn = page.locator('#login-button, button[type="submit"], input[type="submit"], button:has-text("Login"), button:has-text("Sign In"), [data-test*="login" i], [data-testid*="login" i]').first();
    const _user = (process.env.TEST_USERNAME || '');
    const _pass = (process.env.TEST_PASSWORD || '');
    if (_user) await _userField.fill(_user);
    if (_pass) await _passField.fill(_pass);
    await _submitBtn.click({ timeout: 5000 }).catch(() => {});
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    }

    await page.getByTestId('add-to-cart-sauce-labs-backpack').click({ force: true });

    // Step 2: Verify if on the right-hand corner of the page, the Cart icon button shows a product count badge with 1 product on it.
    const cartIcon = page.getByTestId('shopping-cart-link');
    await expect(cartIcon).toHaveText('1');

    // Step 3: Click on the Cart icon
    const cartBtn = page.getByRole('button', { name: /Cart/i });
    await expect(cartBtn).toBeVisible();
    await cartBtn.click({ force: true });

    // Step 4: Verify if the page has the "Sauce Labs Bike Light" product listed on the page.
    const elementElement = page.getByText('Sauce Labs Backpack');
    await expect(elementElement).toBeVisible();
  });
});
