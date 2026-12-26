import { test, expect } from '@playwright/test';

test.describe('Successfully Add a Single Item to Cart and Verify Cart Count', () => {
  test('Successfully Add a Single Item to Cart and Verify Cart Count', async ({ page }) => {
    // Step 1: Navigate to {TestEnv}.
    // Navigate to the base URL
    await page.goto(BASE_URL);

    // Step 2: Click the 'Add to cart' button for the 'Sauce Labs Backpack' item.
    // [AUTH] Conditional Login Wall Guard — handles login wall if active
    const isLoginWallPresent = await page.locator('input[type="password"], [data-test="password"], input[name="password"], #password').first().isVisible().catch(() => false);
    if (isLoginWallPresent) {
    console.log('🔐 [AUTH] Active login wall detected. Performing automated login with TestEnv credentials...');
    const usernameField = page.locator('#user-name, #username, input[type="text"][name*="user" i], input[type="email"], input[name*="user" i], input[placeholder*="user" i], [data-test*="user" i], [data-testid*="user" i]').first();
    const passwordField = page.locator('#password, input[type="password"], [data-test*="pass" i], [data-testid*="pass" i]').first();
    const submitButton = page.locator('#login-button, button[type="submit"], input[type="submit"], button:has-text("Login"), button:has-text("Sign In"), [data-test="login-button"], [data-testid="login-button"]').first();
    if ((process.env.TEST_USERNAME || '')) await usernameField.fill((process.env.TEST_USERNAME || ''));
    if ((process.env.TEST_PASSWORD || '')) await passwordField.fill((process.env.TEST_PASSWORD || ''));
    if (await submitButton.isVisible().catch(() => false)) {
    await submitButton.click({ timeout: 5000 }).catch(() => {});
    } else {
    await passwordField.press('Enter').catch(() => {});
    }
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(500);
    }
    // Locate the 'Sauce Labs Backpack' item container
    const sauceLabsBackpackItem = page.locator('.inventory_item:has-text("Sauce Labs Backpack")');
    await expect(sauceLabsBackpackItem).toBeVisible(); // Pre-action assertion: Item is visible

    // Locate the 'Add to cart' button within that item
    const addToCartButton = sauceLabsBackpackItem.getByRole('button', { name: 'Add to cart' });
    await expect(addToCartButton).toBeVisible(); // Pre-action assertion: Button is visible
    await expect(addToCartButton).toHaveText('Add to cart'); // Pre-action assertion: Button has correct initial text

    // Click the 'Add to cart' button
    await addToCartButton.click();

    // Post-action assertion: Verify the button text changed to 'Remove'
    const removeButton = sauceLabsBackpackItem.getByRole('button', { name: 'Remove' });
    await expect(removeButton).toBeVisible(); // Post-action assertion: 'Remove' button is now visible
    await expect(removeButton).toHaveText('Remove'); // Post-action assertion: 'Remove' button has correct text

    // Step 3: Verify that the shopping cart link icon displays the number '1'.
    // Locate the shopping cart badge
    const shoppingCartBadge = page.locator('.shopping_cart_badge');
    await expect(shoppingCartBadge).toBeVisible(); // Pre-action assertion: Cart badge is visible

    // Assert that the cart badge displays the number '1'
    await expect(shoppingCartBadge).toHaveText('1'); // Post-action assertion: Cart badge shows '1'
    const shoppingCartLink = page.locator('.shopping_cart_link');
    await expect(shoppingCartLink).toHaveAttribute('data-test', 'shopping-cart-link'); // Post-action assertion: Verify accessibility attribute
  });
});
