import { test, expect } from '@playwright/test';

test.describe('Add a single high-priced item to the cart and verify cart icon and view.', () => {
  test('Add a single high-priced item to the cart and verify cart icon and view.', async ({ page }) => {
    // Step 1: Navigate to {TestEnv}.
    await page.goto(process.env.URL);
    // Assert initial navigation to the base URL
    await expect(page).toHaveURL(new RegExp(`^${process.env.URL.replace(/\./g, '\\.')}.*`));

    const passwordInput = page.locator('input[type="password"], [data-test="password"]');
    // Check if the login form is visible, indicating a login is required
    if (await passwordInput.isVisible()) {
    const usernameInput = page.locator('input[type="text"], [data-test="username"]');
    const loginButton = page.locator('input[type="submit"], [data-test="login-button"]');

    await expect(usernameInput).toBeVisible(); // Verify username input is present
    await usernameInput.fill((process.env.TEST_USERNAME || ''));
    await expect(passwordInput).toBeVisible(); // Verify password input is present
    await passwordInput.fill((process.env.TEST_PASSWORD || ''));
    await expect(loginButton).toBeVisible(); // Verify login button is present
    await loginButton.click();

    // Assert successful navigation to the inventory page after login
    await expect(page).toHaveURL(/.*\/inventory\.html/);
    const productsHeader = page.getByRole('span', { name: 'Products' });
    await expect(productsHeader).toBeVisible(); // Verify 'Products' header is visible on inventory page
    } else {
    // If login form is not visible, assume already logged in or on the correct page
    console.log('Login form not visible, assuming already authenticated or on target page.');
    await expect(page).toHaveURL(/.*\/inventory\.html/); // Still assert being on inventory page
    }

    // Step 2: Click the 'Add to cart' button for the 'Sauce Labs Fleece Jacket' item.
    const fleeceJacketItem = page.locator('.inventory_item:has-text("Sauce Labs Fleece Jacket")');
    await expect(fleeceJacketItem).toBeVisible(); // Verify the item card is visible on the page

    const addToCartBtn = fleeceJacketItem.getByRole('button', { name: /Add to cart/i });
    await expect(addToCartBtn).toBeVisible(); // Verify the 'Add to cart' button is visible for the item
    await addToCartBtn.click();

    // After clicking, the button text should change to 'Remove'
    const removeBtn = fleeceJacketItem.getByRole('button', { name: /Remove/i });
    await expect(removeBtn).toBeVisible(); // Verify the button text has changed to 'Remove'
    await expect(addToCartBtn).not.toBeVisible(); // Ensure the old 'Add to cart' button is no longer visible

    // Step 3: Verify the shopping cart icon displays a count of '1'.
    const shoppingCartBadge = page.locator('.shopping_cart_badge');
    await expect(shoppingCartBadge).toBeVisible(); // Verify the cart badge is visible
    await expect(shoppingCartBadge).toHaveText('1'); // Assert the cart badge displays the correct count
    console.log(`Shopping cart badge shows: ${await shoppingCartBadge.textContent()}`);

    // Step 4: Click the shopping cart link.
    const shoppingCartLink = page.locator('.shopping_cart_link');
    await expect(shoppingCartLink).toBeVisible(); // Verify the shopping cart icon/link is visible
    await shoppingCartLink.click();

    // Assert navigation to the cart page
    await expect(page).toHaveURL(/.*\/cart\.html/); // Verify the URL has changed to the cart page
    const yourCartHeader = page.getByRole('span', { name: 'Your Cart' });
    await expect(yourCartHeader).toBeVisible(); // Verify 'Your Cart' header is visible on the cart page

    // Step 5: Verify the 'Sauce Labs Fleece Jacket' item is displayed in the cart view.
    const cartItem = page.locator('.cart_item:has-text("Sauce Labs Fleece Jacket")');
    await expect(cartItem).toBeVisible(); // Verify the 'Sauce Labs Fleece Jacket' item is present in the cart

    const cartItemName = cartItem.locator('.inventory_item_name');
    await expect(cartItemName).toHaveText('Sauce Labs Fleece Jacket'); // Assert the item name is correct

    const cartItemQuantity = cartItem.locator('.cart_quantity');
    await expect(cartItemQuantity).toHaveText('1'); // Assert the quantity of the item in the cart is '1'
  });
});
