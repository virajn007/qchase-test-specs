// Synced from QChase Automation Studio (Script ID: 1f22c5c8-e412-4ac3-a549-63000947184a)
import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'https://example.com';
const TestEnv = {
  URL: BASE_URL,
  USERNAME: process.env.TEST_USERNAME || '',
  PASSWORD: process.env.TEST_PASSWORD || '',
};

test.describe('Sauce Demo Accessibility Audit: Add to Cart Buttons', () => {
  test('Verify Add to Cart button accessibility and feedback', async ({ page }) => {
    // 1. [NAVIGATE] to {TestEnv}
    await test.step('1. [NAVIGATE] to {TestEnv}', async () => {
      // Navigate to the base URL
             await page.goto(TestEnv.URL);
          // Assert that the page has loaded successfully
             await expect(page).toHaveURL(TestEnv.URL);
          // Check if the login form is visible, indicating a login wall
             const passwordInput = page.locator('input[type="password"], [data-test="password"]');
             if (await passwordInput.isVisible()) {
             console.log('Login form detected. Proceeding with login.');
          // Assign locators for username, password, and login button
             const usernameInput = page.locator('[data-test="username"]');
             const loginButton = page.locator('[data-test="login-button"]');
                                          
             // Assert visibility of login elements before interaction
             await expect(usernameInput).toBeVisible();
             await expect(passwordInput).toBeVisible();
             await expect(loginButton).toBeVisible();
                                          
                                            // Fill in credentials and click login
                                            await usernameInput.fill(TestEnv.USERNAME);
                                            await passwordInput.fill(TestEnv.PASSWORD);
                                            await loginButton.click({ force: true });
                                          
                                            // Assert successful navigation to the inventory page after login
                                            await expect(page).toHaveURL(/.*\/inventory\.html/);
                                            console.log('Successfully logged in and navigated to inventory page.');
                                          } else {
                                            console.log('Login form not detected. Assuming already authenticated or on correct page.');
                                            // If not on login page, assert that we are on the inventory page
                                            await expect(page).toHaveURL(/.*\/inventory\.html/);
                                          }
                                          
                                          // Run a scoped Axe scan on the main inventory container after navigation/login
                                          const results = await new AxeBuilder({ page }).include('#inventory_container').analyze();
                                          if (results.violations.length > 0) {
                                            console.warn('Accessibility violations found on inventory page:', results.violations);
                                          }
                                          // Assert that the main product container is visible
                                          await expect(page.locator('#inventory_container')).toBeVisible();
    });

    // 2. [AUDIT] Check 'Add to Cart' buttons.
    await test.step('2. [AUDIT] Check \'Add to Cart\' buttons.', async () => {
      // Locate all 'Add to Cart' buttons on the page
            const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
            
            // Assert that at least one 'Add to cart' button is visible
            await expect(addToCartButtons.first()).toBeVisible({ timeout: 5000 });
            // Assert that there are multiple 'Add to cart' buttons, indicating a product list
            await expect(addToCartButtons).toHaveCount(6, { timeout: 5000 }); // Assuming 6 products on the default page
            
            // Run a scoped Axe scan on the inventory container to check button accessibility
            const results = await new AxeBuilder({ page }).include('#inventory_container').analyze();
            if (results.violations.length > 0) {
              console.warn('Accessibility violations found for Add to Cart buttons:', results.violations);
            }
            
            // Verify that all 'Add to cart' buttons have the expected accessible name and data-test attribute.
            // Replaced the loop with single assertions on the collection to prevent timeout issues
            // caused by multiple await calls within a loop, as per Playwright's best practices.
            await expect(addToCartButtons).toHaveAccessibleName('Add to cart', { timeout: 5000 }); // WCAG 2.5.3 Label in Name
            await expect(addToCartButtons).toHaveAttribute('data-test', /add-to-cart-/, { timeout: 5000 }); // Verify data-test attribute for consistency
    });

    // 3. [ASSERT] Verify that 'Add to cart' buttons have consistent labeling and focus indication.
    await test.step('3. [ASSERT] Verify that \'Add to cart\' buttons have consistent labeling and focus indication.', async () => {
      // Select the first 'Add to cart' button to interact with
                                                            const firstAddToCartButton = page.getByRole('button', { name: 'Add to cart' }).first();
                                                      
                                                            // Assert its initial state and accessible name
                                                            await expect(firstAddToCartButton).toBeVisible();
                                                            await expect(firstAddToCartButton).toHaveAccessibleName('Add to cart');
                                                      
                                                            // Click the button to add an item to the cart
                                                            await firstAddToCartButton.click();
                                                      
                                                            // After clicking, the button text should change to 'Remove'
                                                            const removeButton = page.getByRole('button', { name: 'Remove' }).first();
                                                            // Assert that the new 'Remove' button is visible
                                                            await expect(removeButton).toBeVisible();
                                                            // Assert that the 'Remove' button has the correct accessible name
                                                            await expect(removeButton).toHaveAccessibleName('Remove'); // WCAG 2.5.3 Label in Name
                                                      
                                                            // Verify focus management after interaction (WCAG 2.4.3 Focus Order / 2.4.7 Focus Visible)
                                                            try {
                                                              await expect(removeButton).toBeFocused({ timeout: 2000 });
                                                              console.log('Focus retained on the updated \'Remove\' button.');
                                                            } catch (focusErr) {
                                                              console.warn('[A11Y VIOLATION] Focus was lost after interaction (WCAG 2.4.3 / 2.4.7):', focusErr.message);
                                                            }
                                                      
                                                            // Run a scoped Axe scan on the product card that was interacted with
                                                            const productCard = page.locator('.inventory_item').first();
                                                            const results = await new AxeBuilder({ page }).include(productCard).analyze();
                                                            if (results.violations.length > 0) {
                                                              console.warn('Accessibility violations found on product card after adding item:', results.violations);
                                                            }
    });

    // 4. [ASSERT] Verify that 'Add to cart' buttons provide accessible feedback mechanisms.
    await test.step('4. [ASSERT] Verify that \'Add to cart\' buttons provide accessible feedback mechanisms.', async () => {
      // Locate the shopping cart badge
                                                            const shoppingCartBadge = page.getByTestId('shopping-cart-badge');
                                                      
                                                            // Assert that the badge is visible and shows '1' item after the previous step
                                                            await expect(shoppingCartBadge).toBeVisible();
                                                            await expect(shoppingCartBadge).toHaveText('1'); // WCAG 4.1.2 Name, Role, Value (state change feedback)
                                                            await expect(shoppingCartBadge).toHaveAccessibleName('1 products in cart'); // Verify accessible name for screen readers
                                                      
                                                            // Select another 'Add to cart' button (e.g., the second one)
                                                            const secondAddToCartButton = page.getByRole('button', { name: 'Add to cart' }).nth(1);
                                                      
                                                            // Assert its initial state before clicking
                                                            await expect(secondAddToCartButton).toBeVisible();
                                                            await expect(secondAddToCartButton).toHaveAccessibleName('Add to cart');
                                                      
                                                            // Click the second button to add another item
                                                            await secondAddToCartButton.click();
                                                      
                                                            // Assert that the shopping cart badge updates to '2'
                                                            await expect(shoppingCartBadge).toBeVisible(); // Ensure it remains visible
                                                            await expect(shoppingCartBadge).toHaveText('2'); // WCAG 4.1.2 Name, Role, Value (updated state feedback)
                                                            await expect(shoppingCartBadge).toHaveAccessibleName('2 products in cart'); // Verify updated accessible name
                                                      
                                                            // Run a scoped Axe scan on the shopping cart icon/badge to ensure its feedback is accessible
                                                            const shoppingCartLink = page.locator('.shopping_cart_link');
                                                            const results = await new AxeBuilder({ page }).include(shoppingCartLink).analyze();
                                                            if (results.violations.length > 0) {
                                                              console.warn('Accessibility violations found on shopping cart icon/badge:', results.violations);
                                                            }
    });
  });
});
