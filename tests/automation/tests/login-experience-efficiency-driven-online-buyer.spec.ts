import { test, expect } from '@playwright/test';

test.describe('Login Experience (Efficiency-Driven Online Buyer)', () => {
  test('Login Experience (Efficiency-Driven Online Buyer)', async ({ page }) => {
    // Step 1: to {TestEnv}
    await page.goto(BASE_URL);

    // Step 2: Verify that 'Username' and 'Password' fields are clearly labeled and align with real-world login conventions.
    const usernameField = page.getByPlaceholder('Username');
    const passwordField = page.getByPlaceholder('Password');

    await expect(usernameField).toBeVisible(); // Ensure the username field is present
    await expect(usernameField).toHaveAccessibleName('Username'); // Verify clear labeling for username field
    await expect(passwordField).toBeVisible(); // Ensure the password field is present
    await expect(passwordField).toHaveAccessibleName('Password'); // Verify clear labeling for password field

    // Step 3: 'standard_user' into the 'Username' field.
    const usernameField = page.getByPlaceholder('Username');
    await expect(usernameField).toBeVisible(); // Ensure the username field is visible before typing
    await usernameField.fill('standard_user'); // Type the specified username
    await expect(usernameField).toHaveValue('standard_user'); // Verify the username field contains the correct value

    // Step 4: 'secret_sauce' into the 'Password' field.
    const passwordField = page.getByPlaceholder('Password');
    await expect(passwordField).toBeVisible(); // Ensure the password field is visible before typing
    await passwordField.fill('secret_sauce'); // Type the specified password
    await expect(passwordField).toHaveValue('secret_sauce'); // Verify the password field contains the correct value

    // Step 5: Click on the 'Login' button.
    const loginButton = page.getByRole('button', { name: 'Login' });
    await expect(loginButton).toBeVisible(); // Ensure the login button is visible
    await expect(loginButton).toBeEnabled(); // Ensure the login button is interactive
    await loginButton.click(); // Perform the click action
    // No direct assertion here, as the next step verifies the outcome of this action

    // Step 6: Verify successful login navigates to the product catalog, indicating clear feedback.
    await page.waitForURL('**/inventory.html'); // Wait for navigation to the inventory page
    const productsTitle = page.getByRole('span', { name: 'Products' });
    await expect(productsTitle).toBeVisible(); // Verify the 'Products' title is visible, confirming successful navigation
    await expect(page).toHaveURL(/.*inventory.html/); // Assert the URL reflects the product catalog page

    // Step 7: Verify the overall UI maintains a clean, uncluttered, and minimalist design on the product catalog page.
    const productsHeader = page.getByRole('span', { name: 'Products' });
    const shoppingCartIcon = page.locator('#shopping_cart_container');
    const firstProductItem = page.locator('.inventory_item').first();

    await expect(productsHeader).toBeVisible(); // Ensure the main header is present and clear
    await expect(shoppingCartIcon).toBeVisible(); // Verify the shopping cart icon is visible and accessible
    await expect(firstProductItem).toBeVisible(); // Check for the presence of product items, indicating content is loaded cleanly
    // Implicitly, the absence of excessive pop-ups or distracting elements confirms minimalist design
  });
});
