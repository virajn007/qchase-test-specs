import { test, expect } from '@playwright/test';

test.describe('Product Browsing & Sorting (Value-Focused Price Comparator)', () => {
  test('Product Browsing & Sorting (Value-Focused Price Comparator)', async ({ page }) => {
    // Step 1: to {TestEnv}
    await page.goto(BASE_URL);

    // Step 2: 'standard_user' into the 'Username' field.
    const usernameField = page.getByPlaceholder('Username');
    await expect(usernameField).toBeVisible(); // Ensure the username field is visible before typing
    await usernameField.fill('standard_user'); // Type the specified username into the field
    await expect(usernameField).toHaveValue('standard_user'); // Verify the input field contains the correct value for user feedback

    // Step 3: 'secret_sauce' into the 'Password' field.
    const passwordField = page.getByPlaceholder('Password');
    await expect(passwordField).toBeVisible(); // Ensure the password field is visible before typing
    await passwordField.fill('secret_sauce'); // Type the specified password into the field
    await expect(passwordField).toHaveValue('secret_sauce'); // Verify the input field contains the correct value for user feedback

    // Step 4: Click on the 'Login' button.
    const loginButton = page.getByRole('button', { name: 'Login' });
    await expect(loginButton).toBeVisible(); // Ensure the login button is visible and interactive
    await loginButton.click(); // Click the login button to proceed to the next page
    // Verify successful navigation to the products page by checking for a prominent element
    const productsTitle = page.getByRole('span', { name: 'Products' });
    await expect(productsTitle).toBeVisible(); // Assert that the 'Products' title is visible, indicating successful login

    // Step 5: Select 'Price (low to high)' from the product sort dropdown.
    const sortDropdown = page.getByTestId('product_sort_container');
    await expect(sortDropdown).toBeVisible(); // Ensure the sort dropdown is visible and ready for interaction
    await sortDropdown.selectOption('lohi'); // Select the option corresponding to 'Price (low to high)'
    // Verify the dropdown visually updates to show the selected value immediately
    await expect(sortDropdown).toHaveValue('lohi'); // Assert the dropdown's value is now 'lohi' for clear system status

    // Step 6: Verify the product list immediately re-arranges by price (low to high) and the dropdown visually updates to show the active selection.
    const sortDropdown = page.getByTestId('product_sort_container');
    // Re-verify the dropdown visually updates to show the active selection for robust feedback check
    await expect(sortDropdown).toHaveValue('lohi'); // Assert the dropdown still shows 'Price (low to high)' as selected

    // Get all product price elements to verify sorting order
    const productPriceLocators = page.locator('.inventory_item_price');
    await expect(productPriceLocators).toHaveCountGreaterThan(0); // Ensure there are products displayed to verify their prices

    // Extract and parse prices from the displayed product list
    const pricesText = await productPriceLocators.allTextContents();
    const prices = pricesText.map(price => parseFloat(price.replace('$', '')));

    // Verify the prices are sorted in ascending order (low to high)
    for (let i = 0; i < prices.length - 1; i++) {
    expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]); // Assert each price is less than or equal to the next one
    }
    // Verify the selected sort option text is visible, confirming system status
    await expect(page.getByText('Price (low to high)')).toBeVisible();
  });
});
