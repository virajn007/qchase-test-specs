// Synced from QChase Automation Studio (Script ID: 03cae3e3-b654-4020-8959-0f6d81085c0e)
import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
const TestEnv = {
  URL: BASE_URL,
  USERNAME: process.env.TEST_USERNAME || 'standard_user',
  PASSWORD: process.env.TEST_PASSWORD || 'secret_sauce'
};

test('Exploratory Test: Add Sauce Labs Backpack to Cart and Verify', async ({ page }) => {
  await test.step('1. [NAVIGATE] Navigate to {TestEnv}.', async () => {
    // Navigate to the base URL
    await page.goto(BASE_URL);
          // [AUTH] Conditional Login Wall Guard — handles login wall if active
      const isLoginWallPresent = await page.locator('input[type="password"], [data-test="password"], input[name="password"]').isVisible().catch(() => false);
      if (isLoginWallPresent) {
        const usernameField = page.locator('#user-name, #username, input[type="text"][name*="user" i], input[type="email"], input[name*="user" i], input[placeholder*="user" i], [data-test*="user" i], [data-testid*="user" i]').first();
        const passwordField = page.locator('#password, input[type="password"], [data-test*="pass" i], [data-testid*="pass" i]').first();
        const submitButton = page.locator('#login-button, button[type="submit"], input[type="submit"], button:has-text("Login"), button:has-text("Sign In"), [data-test="login-button"], [data-testid="login-button"]').first();
        await usernameField.fill(TestEnv.USERNAME || '');
        await passwordField.fill(TestEnv.PASSWORD || '');
        await passwordField.press('Enter').catch(() => {});
        await submitButton.click({ force: true, timeout: 5000 }).catch(() => {});
        await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
        await page.waitForTimeout(500);
      }


      // Assert successful navigation to inventory page after login
      await expect(page).toHaveURL(/.*\/inventory\.html/);
      await expect(page.getByText('Products')).toBeVisible(); // Verify 'Products' title is visible
    } else {
      // If not on login page, assume already logged in and on inventory page
      await expect(page).toHaveURL(/.*\/inventory\.html/);
      await expect(page.getByText('Products')).toBeVisible(); // Verify 'Products' title is visible
    }
  });

  await test.step('2. [CLICK] Click the "Add to cart" button for the "Sauce Labs Backpack" item.', async () => {
    // Locate the 'Add to cart' button for 'Sauce Labs Backpack'
    const sauceLabsBackpackItem = page.locator('.inventory_item:has-text("Sauce Labs Backpack")');
    const addToCartButton = sauceLabsBackpackItem.getByRole('button', { name: 'Add to cart' });

    await expect(addToCartButton).toBeVisible(); // Pre-action: Verify the 'Add to cart' button is visible
    await addToCartButton.click(); // Perform the click action

    // Post-action: Verify the button text has changed to 'Remove'
    const removeButton = sauceLabsBackpackItem.getByRole('button', { name: 'Remove' });
    await expect(removeButton).toBeVisible(); // Verify 'Remove' button is now visible
    await expect(removeButton).toHaveText('Remove'); // Verify the text content of the button
  });

  await test.step('3. [ASSERT] Verify that the shopping cart link icon displays the number \'1\'.', async () => {
    // Locate the shopping cart badge element
    const shoppingCartBadge = page.locator('.shopping_cart_badge');

    await expect(shoppingCartBadge).toBeVisible(); // Verify the cart badge is visible
    await expect(shoppingCartBadge).toHaveText('1'); // Assert that the badge displays '1'
    await expect(shoppingCartBadge).toHaveCount(1); // Ensure only one cart badge is present
  });

  await test.step('4. [CLICK] Click the shopping cart link icon.', async () => {
    // Locate the shopping cart link icon
    const shoppingCartLink = page.locator('#shopping_cart_container a');

    await expect(shoppingCartLink).toBeVisible(); // Pre-action: Verify the shopping cart link is visible
    await shoppingCartLink.click(); // Perform the click action

    // Post-action: Assert that the URL has changed to the cart page
    await expect(page).toHaveURL(/.*\/cart\.html/); // Verify navigation to the cart page
    await expect(page.getByText('Your Cart')).toBeVisible(); // Verify 'Your Cart' title is visible
  });

  await test.step('5. [ASSERT] Verify that the "Sauce Labs Backpack" item is present in the cart view.', async () => {
    // Locate the 'Sauce Labs Backpack' item within the cart list
    const cartItemSauceLabsBackpack = page.locator('.cart_item:has-text("Sauce Labs Backpack")');
    const itemName = cartItemSauceLabsBackpack.getByText('Sauce Labs Backpack');

    await expect(cartItemSauceLabsBackpack).toBeVisible(); // Verify the entire cart item container is visible
    await expect(itemName).toBeVisible(); // Assert that the item name 'Sauce Labs Backpack' is visible
    await expect(itemName).toHaveText('Sauce Labs Backpack'); // Verify the exact text of the item name
  });

  await test.step('6. [ASSERT] Verify that the quantity for the "Sauce Labs Backpack" item in the cart is \'1\'.', async () => {
    // Locate the quantity element for the 'Sauce Labs Backpack' item in the cart
    const cartItemSauceLabsBackpack = page.locator('.cart_item:has-text("Sauce Labs Backpack")');
    const itemQuantity = cartItemSauceLabsBackpack.locator('.cart_quantity');

    await expect(itemQuantity).toBeVisible(); // Verify the quantity element is visible
    await expect(itemQuantity).toHaveText('1'); // Assert that the quantity displayed is '1'
    await expect(itemQuantity).toHaveCount(1); // Ensure only one quantity element for this item
  });
});
