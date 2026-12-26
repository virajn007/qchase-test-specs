import { test, expect } from '@playwright/test';

test.describe('Verify a single added product is correctly displayed on the Shopping Cart page', () => {
  test('Verify a single added product is correctly displayed on the Shopping Cart page', async ({ page }) => {
    // Step 0: Navigate to target application
    await page.goto(process.env.BASE_URL || '/');

    // Step 1: [CLICK] Click the shopping cart icon in the header
    const cartBtn = page.locator('.shopping_cart_link, [data-test="shopping-cart-link"]');
    await expect(cartBtn).toBeVisible();
    await cartBtn.click({ force: true });

    // Step 2: [ASSERT] Verify user is redirected to the '/cart.html' page.
    await expect(page).toHaveURL(/.*cart.html/i);

    // Step 3: Locate the cart items area on the '/cart.html' page
    // TODO: Implement step — Locate the cart items area on the '/cart.html' page

    // Step 4: [ASSERT] Verify "Sauce Labs Backpack" is listed within the cart items area (e.g., identified by class '.inventory_item_name').
    const cartBtn = page.locator('.inventory_item_name:has-text("Sauce Labs Backpack")');
    await expect(cartBtn).toBeVisible();
  });
});
