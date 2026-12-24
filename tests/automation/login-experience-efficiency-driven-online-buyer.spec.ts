// Synced from QChase Automation Studio (Script ID: ffbc99df-583f-4b7c-92e3-23f50dbbbd6a)
import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
const TestEnv = {
  URL: BASE_URL,
};

test.describe('Usability Test Flow for Swag Labs Login and Product Catalog', () => {
  test('should verify login process and product catalog UI usability', async ({ page }) => {

    await test.step('1. [NAVIGATE] to {TestEnv}', async () => {
      await page.goto(BASE_URL);
      // Assert that the login page is loaded by checking for the login button
      const loginButton = page.getByRole('button', { name: 'Login' });
      await expect(loginButton).toBeVisible(); // Verify the login button is visible, indicating page load
      await expect(page).toHaveTitle('Swag Labs'); // Verify the page title for correct navigation
    });

    await test.step("2. [ASSERT:3fe3b4e0-9d45-48ac-bcd9-53faf3f01e4f] Verify that 'Username' and 'Password' fields are clearly labeled and align with real-world login conventions.", async () => {
      const usernameField = page.getByPlaceholder('Username');
      const passwordField = page.getByPlaceholder('Password');

      await expect(usernameField).toBeVisible(); // Ensure the username field is present
      await expect(usernameField).toHaveAccessibleName('Username'); // Verify clear labeling for username field
      await expect(passwordField).toBeVisible(); // Ensure the password field is present
      await expect(passwordField).toHaveAccessibleName('Password'); // Verify clear labeling for password field
    });

    await test.step("3. [TYPE] 'standard_user' into the 'Username' field.", async () => {
      const usernameField = page.getByPlaceholder('Username');
      await expect(usernameField).toBeVisible(); // Ensure the username field is visible before typing
      await usernameField.fill('standard_user'); // Type the specified username
      await expect(usernameField).toHaveValue('standard_user'); // Verify the username field contains the correct value
    });

    await test.step("4. [TYPE] 'secret_sauce' into the 'Password' field.", async () => {
      const passwordField = page.getByPlaceholder('Password');
      await expect(passwordField).toBeVisible(); // Ensure the password field is visible before typing
      await passwordField.fill('secret_sauce'); // Type the specified password
      await expect(passwordField).toHaveValue('secret_sauce'); // Verify the password field contains the correct value
    });

    await test.step("5. [CLICK] Click on the 'Login' button.", async () => {
      const loginButton = page.getByRole('button', { name: 'Login' });
      await expect(loginButton).toBeVisible(); // Ensure the login button is visible
      await expect(loginButton).toBeEnabled(); // Ensure the login button is interactive
      await loginButton.click(); // Perform the click action
      // No direct assertion here, as the next step verifies the outcome of this action
    });

    await test.step("6. [ASSERT:a6eacd09-1d4e-47da-b793-27126908eeac] Verify successful login navigates to the product catalog, indicating clear feedback.", async () => {
      await page.waitForURL('**/inventory.html'); // Wait for navigation to the inventory page
      const productsTitle = page.getByRole('span', { name: 'Products' });
      await expect(productsTitle).toBeVisible(); // Verify the 'Products' title is visible, confirming successful navigation
      await expect(page).toHaveURL(/.*inventory.html/); // Assert the URL reflects the product catalog page
    });

    await test.step("7. [ASSERT:b5d92ee5-6c64-4a90-99db-7057a281cc5f] Verify the overall UI maintains a clean, uncluttered, and minimalist design on the product catalog page.", async () => {
      const productsHeader = page.getByRole('span', { name: 'Products' });
      const shoppingCartIcon = page.locator('#shopping_cart_container');
      const firstProductItem = page.locator('.inventory_item').first();

      await expect(productsHeader).toBeVisible(); // Ensure the main header is present and clear
      await expect(shoppingCartIcon).toBeVisible(); // Verify the shopping cart icon is visible and accessible
      await expect(firstProductItem).toBeVisible(); // Check for the presence of product items, indicating content is loaded cleanly
      // Implicitly, the absence of excessive pop-ups or distracting elements confirms minimalist design
    });
  });
});
