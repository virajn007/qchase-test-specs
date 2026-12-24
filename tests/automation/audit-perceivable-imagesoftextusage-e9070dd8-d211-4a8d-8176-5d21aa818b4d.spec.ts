// Synced from QChase Automation Studio (Script ID: 8d3d41be-45dd-436d-ac43-54051426f2b9)
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || 'standard_user', // Default for saucedemo
    PASSWORD: process.env.TEST_PASSWORD || 'secret_sauce' // Default for saucedemo
};

test.describe('Accessibility Audit of Inventory Page Text Elements', () => {

    test('Verify text elements are rendered text and perform general audit', async ({ page }) => {

        await test.step('1. [NAVIGATE] to {TestEnv} and Login', async () => {
      await page.goto(BASE_URL);
           await page.goto(BASE_URL);
            // Assert that the page has navigated to the expected base URL (login page)
            await expect(page).toHaveURL(/.*saucedemo\.com/);

            // Locate login elements using resilient locators
            const usernameField = page.getByPlaceholder('Username');
            const passwordField = page.getByPlaceholder('Password');
            const loginButton = page.getByRole('button', { name: 'Login' });

            // Assert visibility of login elements before interaction
            await expect(usernameField).toBeVisible(); // Verify username field is visible
            await expect(passwordField).toBeVisible(); // Verify password field is visible
            await expect(loginButton).toBeVisible();   // Verify login button is visible

            // Perform login actions
            await usernameField.fill(TestEnv.USERNAME); // Fill username from environment variables
            await passwordField.fill(TestEnv.PASSWORD); // Fill password from environment variables
            await loginButton.click();                  // Click the login button

            // Assert successful navigation to the inventory page after login
            await expect(page).toHaveURL(/.*inventory\.html/); // Verify URL after successful login
            const inventoryContainer = page.locator('#inventory_container');
            await expect(inventoryContainer).toBeVisible(); // Verify the main inventory content is visible
        });

        await test.step('2. [AUDIT] Perform a general accessibility audit of the visible content on the inventory page, focusing on text elements.', async () => {
            // Perform a comprehensive accessibility scan on the entire page content
            const accessibilityScanResults = await new AxeBuilder({ page })
                .withTags(['wcag2a', 'wcag21a', 'wcag2aa', 'wcag21aa', 'best-practice']) // Include common WCAG standards and best practices
                .analyze();

            // Log any accessibility violations found for debugging purposes
            if (accessibilityScanResults.violations.length > 0) {
                console.warn('Accessibility Violations Found:', accessibilityScanResults.violations);
            }

            // Assert that no accessibility violations are present on the inventory page.
            // This audit specifically focuses on text elements, so issues like contrast, font size, 
            // and text alternatives would be critical here.
            expect(accessibilityScanResults.violations).toHaveLength(0); // Verify no accessibility violations
        });

        await test.step('3. [ASSERT:E9070DD8-D211-4A8D-8176-5D21AA818B4D] Verify that essential text elements like product titles, prices, and navigation items are rendered as actual HTML text, not as images.', async () => {
            // Locate all product title links using the provided locator
            const productTitleLinks = page.locator('a[data-test$="-title-link"]');
            // Assert that at least one product title link is present on the page
            await expect(productTitleLinks).toHaveCountGreaterThan(0); 

            // Iterate through each product title link to verify it's HTML text
            const titleCount = await productTitleLinks.count();
            for (let i = 0; i < titleCount; i++) {
                const titleLink = productTitleLinks.nth(i);
                // Assert that the element itself is not an <img> tag
                await expect(titleLink).not.toHaveJSProperty('tagName', 'IMG');
                // Assert that the element does not contain any <img> children
                const hasImageChild = await titleLink.evaluate(el => el.querySelector('img') !== null);
                expect(hasImageChild).toBe(false); // Verify no image children within the title link
                // Assert that the element has visible text content
                await expect(titleLink).toHaveText(/./); // Verify it contains some text
            }

            // Locate all product price elements
            const productPrices = page.locator('.inventory_item_price');
            // Assert that at least one product price element is present on the page
            await expect(productPrices).toHaveCountGreaterThan(0); 

            // Iterate through each product price element to verify it's HTML text
            const priceCount = await productPrices.count();
            for (let i = 0; i < priceCount; i++) {
                const priceElement = productPrices.nth(i);
                // Assert that the element itself is not an <img> tag
                await expect(priceElement).not.toHaveJSProperty('tagName', 'IMG');
                // Assert that the element does not contain any <img> children
                const hasImageChild = await priceElement.evaluate(el => el.querySelector('img') !== null);
                expect(hasImageChild).toBe(false); // Verify no image children within the price element
                // Assert that the element has text content matching a price format
                await expect(priceElement).toHaveText(/^\$\d+(\.\d{2})?$/); // Verify it contains text in a currency format
            }

            // Locate the main shopping cart navigation link
            const shoppingCartLink = page.locator('.shopping_cart_link');
            // Assert that the shopping cart link is visible on the page
            await expect(shoppingCartLink).toBeVisible(); 

            // Verify the shopping cart link is HTML text
            // Assert that the element itself is not an <img> tag
            await expect(shoppingCartLink).not.toHaveJSProperty('tagName', 'IMG');
            // Assert that the element does not contain any <img> children
            const hasImageChildCart = await shoppingCartLink.evaluate(el => el.querySelector('img') !== null);
            expect(hasImageChildCart).toBe(false); // Verify no image children within the cart link
            // Assert that the element has an accessible name related to 'cart'
            await expect(shoppingCartLink).toHaveAccessibleName(/cart/i); // Verify it has an accessible name
        });
    });
});
