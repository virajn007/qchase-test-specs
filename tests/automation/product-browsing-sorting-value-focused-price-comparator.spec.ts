// Synced from QChase Automation Studio (Script ID: a0ccffb8-17d0-4137-aec5-94c94ce98308)
import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
const TestEnv = {
  URL: BASE_URL,
};

test.describe('Usability Test: Product Sorting and System Status', () => {
    test('Verify product sorting by price (low to high) provides clear system status feedback', async ({ page }) => {

        await test.step('1. [NAVIGATE] to {TestEnv}', async () => {
            await page.goto(BASE_URL);
            // Assert that the login page is loaded and visible by checking for a key element
            const loginButton = page.getByRole('button', { name: 'Login' });
            await expect(loginButton).toBeVisible(); // Verify login button is present, indicating page loaded
            // Verify the page title for initial context and correct navigation
            await expect(page).toHaveTitle('Swag Labs');
        });

        await test.step('2. [TYPE] \'standard_user\' into the \'Username\' field.', async () => {
            const usernameField = page.getByPlaceholder('Username');
            await expect(usernameField).toBeVisible(); // Ensure the username field is visible before typing
            await usernameField.fill('standard_user'); // Type the specified username into the field
            await expect(usernameField).toHaveValue('standard_user'); // Verify the input field contains the correct value for user feedback
        });

        await test.step('3. [TYPE] \'secret_sauce\' into the \'Password\' field.', async () => {
            const passwordField = page.getByPlaceholder('Password');
            await expect(passwordField).toBeVisible(); // Ensure the password field is visible before typing
            await passwordField.fill('secret_sauce'); // Type the specified password into the field
            await expect(passwordField).toHaveValue('secret_sauce'); // Verify the input field contains the correct value for user feedback
        });

        await test.step('4. [CLICK] Click on the \'Login\' button.', async () => {
            const loginButton = page.getByRole('button', { name: 'Login' });
            await expect(loginButton).toBeVisible(); // Ensure the login button is visible and interactive
            await loginButton.click(); // Click the login button to proceed to the next page
            // Verify successful navigation to the products page by checking for a prominent element
            const productsTitle = page.getByRole('span', { name: 'Products' });
            await expect(productsTitle).toBeVisible(); // Assert that the 'Products' title is visible, indicating successful login
        });

        await test.step('5. [SELECT] Select \'Price (low to high)\' from the product sort dropdown.', async () => {
            const sortDropdown = page.getByTestId('product_sort_container');
            await expect(sortDropdown).toBeVisible(); // Ensure the sort dropdown is visible and ready for interaction
            await sortDropdown.selectOption('lohi'); // Select the option corresponding to 'Price (low to high)'
            // Verify the dropdown visually updates to show the selected value immediately
            await expect(sortDropdown).toHaveValue('lohi'); // Assert the dropdown's value is now 'lohi' for clear system status
        });

        await test.step('6. [ASSERT:28565729-54a2-4bd3-ad22-22a43623fe86] Verify the product list immediately re-arranges by price (low to high) and the dropdown visually updates to show the active selection.', async () => {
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
});
