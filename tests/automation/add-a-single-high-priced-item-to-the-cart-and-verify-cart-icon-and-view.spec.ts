// Synced from QChase Automation Studio (Script ID: 728893a8-a4f0-434f-b8db-01c1bb7df009)
import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'https://example.com';
const TestEnv = {
  URL: BASE_URL,
  USERNAME: process.env.TEST_USERNAME || '',
  PASSWORD: process.env.TEST_PASSWORD || '',
};

test.describe('Sauce Demo Cart Functionality', () => {
  test('Add Sauce Labs Fleece Jacket to cart and verify', async ({ page }) => {
    // 1. [NAVIGATE] Navigate to {TestEnv}.
    await test.step('1. [NAVIGATE] Navigate to {TestEnv}.', async () => {
      await page.goto(TestEnv.URL);
                        // Assert initial navigation to the base URL
                        await expect(page).toHaveURL(new RegExp(`^${TestEnv.URL.replace(/\./g, '\\.')}.*`));
                  
                        const passwordInput = page.locator('input[type="password"], [data-test="password"]');
                        // Check if the login form is visible, indicating a login is required
                        if (await passwordInput.isVisible({ timeout: 5000 })) {
                          const usernameInput = page.locator('input[type="text"], [data-test="username"]'); // Corrected data-test attribute
                          const loginButton = page.locator('input[type="submit"], [data-test="login-button"]'); // Corrected data-test attribute
                  
                          await expect(usernameInput).toBeVisible({ timeout: 5000 }); // Verify username input is present
                          await usernameInput.fill(TestEnv.USERNAME);
                          await expect(passwordInput).toBeVisible({ timeout: 5000 }); // Verify password input is present
                          await passwordInput.fill(TestEnv.PASSWORD);
                          await expect(loginButton).toBeVisible({ timeout: 5000 }); // Verify login button is present
                          await loginButton.click({ force: true });
                  
                          // Assert successful navigation to the inventory page after login
                          await expect(page).toHaveURL(/.*\/inventory\.html/, { timeout: 10000 });
                          const productsHeader = page.getByRole('span', { name: 'Products' });
                          await expect(productsHeader).toBeVisible({ timeout: 5000 }); // Verify 'Products' header is visible on inventory page
                        } else {
                          // If login form is not visible, assume already logged in or on the correct page
                          console.log('Login form not visible, assuming already authenticated or on target page.');
                          await expect(page).toHaveURL(/.*\/inventory\.html/, { timeout: 10000 }); // Still assert being on inventory page
                        }
    });

    // 2. [CLICK] Click the 'Add to cart' button for the 'Sauce Labs Fleece Jacket' item.
    await test.step('2. [CLICK] Click the \'Add to cart\' button for the \'Sauce Labs Fleece Jacket\' item.', async () => {
      const fleeceJacketItem = page.locator('.inventory_item:has-text("Sauce Labs Fleece Jacket")');
                        await expect(fleeceJacketItem).toBeVisible({ timeout: 5000 }); // Verify the item card is visible on the page
                  
                        // Locate the button for the item, which could be 'Add to cart' or 'Remove', to handle dynamic states.
                        const itemButton = fleeceJacketItem.getByRole('button', { name: /add to cart|remove/i });
                        await expect(itemButton).toBeVisible({ timeout: 5000 }); // Verify the button is visible for the item
                  
                        const buttonText = await itemButton.textContent();
                  
                        if (buttonText && buttonText.toLowerCase().includes('add to cart')) {
                            // If the button is 'Add to cart', proceed to click it
                            await itemButton.click({ force: true });
                  
                            // After clicking, the button text should change to 'Remove'.
                            // Per Rule 3, we re-assert on the same 'itemButton' locator as its state has dynamically changed.
                            await expect(itemButton).toHaveText(/remove/i, { timeout: 5000 }); // Verify the button text has changed to 'Remove'
                        } else if (buttonText && buttonText.toLowerCase().includes('remove')) {
                            // If the button is already 'Remove', the item is already in the cart.
                            // The goal of having the item in the cart is implicitly met, and no 'Add to cart' click is needed.
                            console.log('Sauce Labs Fleece Jacket is already in the cart. No "Add to cart" click needed.');
                            await expect(itemButton).toHaveText(/remove/i, { timeout: 5000 }); // Assert it is indeed the 'Remove' button
                        } else {
                            // Handle any unexpected button state for robustness
                            throw new Error(`Unexpected button state for Sauce Labs Fleece Jacket: ${buttonText}`);
                        }
    });

    // 3. [ASSERT] Verify the shopping cart icon displays a count of '1'.
    await test.step('3. [ASSERT] Verify the shopping cart icon displays a count of \'1\'.', async () => {
      const shoppingCartBadge = page.locator('a.shopping_cart_link');
                        await expect(shoppingCartBadge).toBeVisible({ timeout: 5000 }); // Verify the cart badge is visible
                        await expect(shoppingCartBadge).toHaveText('1'); // Assert the cart badge displays the correct count
                        console.log(`Shopping cart badge shows: ${await shoppingCartBadge.textContent()}`);
    });

    // 4. [CLICK] Click the shopping cart link.
    await test.step('4. [CLICK] Click the shopping cart link.', async () => {
      const shoppingCartLink = page.locator('.shopping_cart_link');
                  await expect(shoppingCartLink).toBeVisible(); // Verify the shopping cart icon/link is visible
                  await shoppingCartLink.click();
            
                  // Assert navigation to the cart page
                  await expect(page).toHaveURL(/.*\/cart\.html/); // Verify the URL has changed to the cart page
                  const yourCartHeader = page.getByRole('span', { name: 'Your Cart' });
                  await expect(yourCartHeader).toBeVisible(); // Verify 'Your Cart' header is visible on the cart page
    });

    // 5. [ASSERT] Verify the 'Sauce Labs Fleece Jacket' item is displayed in the cart view.
    await test.step('5. [ASSERT] Verify the \'Sauce Labs Fleece Jacket\' item is displayed in the cart view.', async () => {
      const cartItem = page.locator('.cart_item:has-text("Sauce Labs Fleece Jacket")');
                  await expect(cartItem).toBeVisible(); // Verify the 'Sauce Labs Fleece Jacket' item is present in the cart
            
                  const cartItemName = cartItem.locator('.inventory_item_name');
                  await expect(cartItemName).toHaveText('Sauce Labs Fleece Jacket'); // Assert the item name is correct
            
                  const cartItemQuantity = cartItem.locator('.cart_quantity');
                  await expect(cartItemQuantity).toHaveText('1'); // Assert the quantity of the item in the cart is '1'
    });
  });
});
