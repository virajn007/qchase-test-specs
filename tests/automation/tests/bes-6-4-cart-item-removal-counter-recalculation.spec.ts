import { test, expect } from '@playwright/test';

test.describe('BES-6.4: Cart Item Removal & Counter Recalculation', () => {
  test('BES-6.4: Cart Item Removal & Counter Recalculation', async ({ page }) => {
    // Step 1: Navigate to the test environment.
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click the "Add to cart" button.
    // [AUTH] Automated login guard — injected by QChase (uses TestEnv credentials)
    const isLoginWallPresent = await page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').isVisible().catch(() => false);
    if (isLoginWallPresent) {
    const usernameField = page.locator('#user-name, #username, input[data-test="username"], input[name*="user" i]').first();
    const passwordField = page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').first();
    const submitButton = page.locator('#login-button, button[data-test="login-button"], input[data-test="login-button"], button[type="submit"], input[type="submit"]').first();
    if ((process.env.TEST_USERNAME || '')) await usernameField.fill((process.env.TEST_USERNAME || '')).catch(() => {});
    if ((process.env.TEST_PASSWORD || '')) await passwordField.fill((process.env.TEST_PASSWORD || '')).catch(() => {});
    if (await submitButton.isVisible().catch(() => false)) {
    await submitButton.click({ timeout: 5000 }).catch(() => {});
    } else {
    await passwordField.press('Enter').catch(() => {});
    }
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(1000);
    }

    const addToCartButton = page.getByRole('button', { name: 'Add to cart', exact: true });
    await expect(addToCartButton).toBeVisible();
    await addToCartButton.click();

    // Step 3: Verify that "1" is visible in the shopping cart badge.
    const shoppingCartBadge = page.locator('.shopping_cart_badge');
    await expect(shoppingCartBadge).toBeVisible();
    await expect(shoppingCartBadge).toHaveText('1');

    // Step 4: Click the "Remove" button.
    const removeButton = page.getByRole('button', { name: 'Remove', exact: true });
    await expect(removeButton).toBeVisible();
    await removeButton.click();

    // Step 5: Verify that the shopping cart badge is hidden.
    const cartBadge = page.locator('.shopping_cart_badge, [data-test="shopping-cart-badge"]');
    await expect(cartBadge).toBeHidden();
  });
});
