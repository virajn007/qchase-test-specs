// Synced from QChase Automation Studio (Script ID: b50ec4c3-4405-42d3-8a0a-f8aeb45b63e3)
import { test, expect } from '@playwright/test';

test('Adding_to_Cart___Cart_Status__Efficiency_Focused_Expediter_', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: to {TestEnv}
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Type 'standard_user' into the 'Username' input field.
  // Locate the username input field
        const usernameInput = page.getByPlaceholder('Username');
        // Verify the username input field is visible before typing
        await expect(usernameInput).toBeVisible();
        // Type the specified username into the field
        await usernameInput.fill(TestEnv.USERNAME);
        // Verify the input field contains the typed value, ensuring data entry was successful
        await expect(usernameInput).toHaveValue('standard_user');

  // Step 3: Type 'secret_sauce' into the 'Password' input field.
  // Locate the password input field
        const passwordInput = page.getByPlaceholder('Password');
        // Verify the password input field is visible before typing
        await expect(passwordInput).toBeVisible();
        // Type the specified password into the field
        await passwordInput.fill(TestEnv.PASSWORD);
        // Verify the input field contains the typed value, ensuring data entry was successful
        await expect(passwordInput).toHaveValue('secret_sauce');

  // Step 4: Click on the 'Login' button.
  // Locate the login button
        const loginButton = page.getByRole('button', { name: 'Login' });
        // Verify the login button is visible and enabled before clicking
        await expect(loginButton).toBeVisible();
        // Click the login button to submit credentials
        await loginButton.click();
        // Verify that the URL has changed to the inventory page, indicating successful login
        await expect(page).toHaveURL(/.*inventory.html/);
        // Verify that the 'Products' title is visible on the new page, confirming navigation
        await expect(page.getByText('Products')).toBeVisible();

  // Step 5: Click on the 'Add to cart' button for 'Sauce Labs Backpack'.
  // Locate the 'Add to cart' button specifically for 'Sauce Labs Backpack'
        const addToCartBtn = page.locator('.inventory_item:has-text("Sauce Labs Backpack")').getByRole('button', { name: 'Add to cart' });
        // Verify the 'Add to cart' button is visible before clicking
        await expect(addToCartBtn).toBeVisible();
        // Click the 'Add to cart' button
        await addToCartBtn.click();
        // Verify that the 'Add to cart' button is no longer visible and has been replaced by a 'Remove' button, indicating item was added
        const removeBtn = page.locator('.inventory_item:has-text("Sauce Labs Backpack")').getByRole('button', { name: 'Remove' });
        await expect(removeBtn).toBeVisible();
        await expect(addToCartBtn).not.toBeVisible(); // Ensure the original button is gone

  // Step 6: Verify that the shopping cart icon in the header updates with a badge indicating '1' item.
  // Locate the shopping cart badge element
        const cartBadge = page.locator('.shopping_cart_badge');
        // Verify that the cart badge is visible, indicating system status update
        await expect(cartBadge).toBeVisible();
        // Verify that the cart badge displays the text '1', confirming one item was added
        await expect(cartBadge).toHaveText('1');
});
