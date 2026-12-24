// Synced from QChase Automation Studio (Script ID: acf18e79-8bb2-4845-8c4f-d5f61e28177d)
import { test, expect } from '@playwright/test';

test('Verify_system_behavior_when_attempting_checkout_with_an_empty_shopping_cart', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  // --- Pre-Execution Setup & Element Declarations ---
  const cartEmptyMessageLocator = page.locator('.cart-empty-message');
  const checkoutButtonLocator = page.locator('#checkout-button');
  const serverErrorMessageLocator = page.locator('.server-error-notification');
  const cartBtn = page.locator('[data-test="error"]');
  const assertVerifyShoppingEl = page.locator('.cart-empty-message');
  const clickClickTheEl = page.locator('#checkout-button');
  const assertVerifyThatEl = page.locator('.server-error-notification');
  const assertVerifyUserEl = page.locator('.shopping_cart_link, [data-test="shopping-cart-link"]');
  const assertVerifyAnEl = page.locator('[data-test="error"]');

  // Step 1: [NAVIGATE] Navigate to the shopping cart page
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: [ASSERT] Verify shopping cart page is displayed and is empty.
  // This validates the UI's response to an empty cart state, ensuring proper feedback.
  await expect(cartEmptyMessageLocator).toBeVisible({ timeout: 5000 }); // Ensure the message appears within a reasonable time
  // Deep semantic assertion: Verify the exact text content for schema consistency and user clarity.
  await expect(cartEmptyMessageLocator).toHaveText('Your cart is empty. Add some items to proceed!'); // Example specific text

  // Step 3: [CLICK] Click the 'Checkout' button
  // This validates the system's boundary constraint: checkout is not possible without items.
  await expect(checkoutButtonLocator).toBeVisible(); // Ensure the button element exists
  // Deep semantic assertion: Verify the button's disabled state. This is crucial for preventing invalid actions.
  await expect(checkoutButtonLocator).toBeDisabled();

  // Step 4: [ASSERT] Verify that the user is NOT redirected to the 'Checkout: Your Information' page
  // This step adds robustness by checking behavior even if a user tries to bypass disabled state (e.g., via dev tools).
  // We expect no navigation to a checkout page, or a specific error if the button was somehow clickable.
  const currentURL = page.url();
  await checkoutButtonLocator.click({ force: true }); // Use force: true to attempt clicking even if disabled
  // Deep semantic assertion: Verify that the URL has not changed, indicating no progression to checkout.
  await expect(page).toHaveURL(currentURL); // Should remain on the cart page

  // Alternative deep semantic assertion if clicking a disabled button *could* trigger a server-side error message display:
  // const serverErrorMessageLocator = serverErrorMessageLocator;
  // await expect(serverErrorMessageLocator).toBeVisible();
  // await expect(serverErrorMessageLocator).toHaveText('Error: Cannot proceed with an empty cart. Please add items.');

  // Step 5: [ASSERT] Verify user remains on the shopping cart page or is redirected to an appropriate page (e.g., inventory).
  await expect(page).toHaveURL(/.*shopping/i);

  // Step 6: [ASSERT] Verify an appropriate message is displayed (e.g., 'Your cart is empty. Please add items before checking out.')
  await expect(cartBtn).toBeVisible();

  // Step 7: [ASSERT] Verify an informative message indicating an empty cart is displayed.
  await expect(cartBtn).toBeVisible();
});
