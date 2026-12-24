// Synced from QChase Automation Studio (Script ID: 491f6d8f-2fca-478c-ab88-591ae6d1e986)
import { test, expect } from '@playwright/test';

test('Verify_a_single_added_product_is_correctly_displayed_on_the_Shopping_Cart_page', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

  // Step 1: [CLICK] Click the shopping cart icon in the header
  const cartBtn = page.locator('.shopping_cart_link, [data-test="shopping-cart-link"]');
  await expect(cartBtn).toBeVisible();
  await cartBtn.click({ force: true });

  // Step 2: [ASSERT] Verify user is redirected to the '/cart.html' page.
  await expect(page).toHaveURL(/.*cart.html/i);

  // Step 3: Locate the cart items area on the '/cart.html' page


  // Step 4: [ASSERT] Verify "Sauce Labs Backpack" is listed within the cart items area (e.g., identified by class '.inventory_item_name').
  const cartBtn = page.locator('.inventory_item_name:has-text("Sauce Labs Backpack")');
  await expect(cartBtn).toBeVisible();
});
