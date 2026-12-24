// Synced from QChase Automation Studio (Script ID: db913128-ea77-464f-a639-122ec72c984c)
import { test, expect } from '@playwright/test';

const { test, expect } = require('@playwright/test');

test.describe('SauceDemo Usability Audit', () => {
  const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
  const TestEnv = {
  URL: BASE_URL,
};

  test('Verify checkout error handling and system feedback', async ({ page }) => {
    await test.step('1. Navigate to {TestEnv}', async () => {
      await page.goto(BASE_URL);
      const loginLogo = page.locator('.login_logo');
      await expect(loginLogo).toBeVisible(); // Verify page load success
      await expect(page).toHaveURL(BASE_URL + '/'); // Ensure we are at the root
    });

    await test.step('2. Enter standard_user into #user-name', async () => {
      const usernameField = page.getByRole('textbox', { name: /username/i });
      await expect(usernameField).toBeVisible();
      await usernameField.fill(TestEnv.USERNAME);
      await expect(usernameField).toHaveValue(TestEnv.USERNAME); // Verify input persistence
    });

    await test.step('3. Enter secret_sauce into #password', async () => {
      const passwordField = page.getByRole('textbox', { name: /password/i });
      await expect(passwordField).toBeVisible();
      await passwordField.fill(TestEnv.PASSWORD);
      await expect(passwordField).toHaveAttribute('type', 'password'); // Verify security masking
    });

    await test.step('4. Click on the #login-button', async () => {
      const loginBtn = page.getByRole('button', { name: /login/i });
      await expect(loginBtn).toBeEnabled();
      await loginBtn.click();
      await expect(page).toHaveURL(/inventory.html/); // Verify successful navigation
    });

    await test.step('5. Click on the #add-to-cart-sauce-labs-backpack button', async () => {
      const addBtn = page.getByRole('button', { name: /add to cart/i }).first();
      await expect(addBtn).toBeVisible();
      await addBtn.click();
      const removeBtn = page.getByRole('button', { name: /remove/i });
      await expect(removeBtn).toBeVisible(); // Verify state change to remove
    });

    await test.step('6. Click on the .shopping_cart_link', async () => {
      const cartLink = page.locator('.shopping_cart_link');
      await expect(cartLink).toBeVisible();
      await cartLink.click();
      await expect(page).toHaveURL(/cart.html/); // Verify navigation to cart
    });

    await test.step('7. Click on the #checkout button', async () => {
      const checkoutBtn = page.getByRole('button', { name: /checkout/i });
      await expect(checkoutBtn).toBeVisible();
      await checkoutBtn.click();
      await expect(page).toHaveURL(/checkout-step-one.html/); // Verify navigation to step one
    });

    await test.step('8. Click on the #continue button without entering any data', async () => {
      const continueBtn = page.getByRole('button', { name: /continue/i });
      await expect(continueBtn).toBeVisible();
      await continueBtn.click();
      // No data entered, expecting validation trigger
    });

    await test.step('9. Verify that the .error-message-container appears immediately to inform the user of the missing fields.', async () => {
      const errorContainer = page.locator('.error-message-container');
      await expect(errorContainer).toBeVisible(); // Verify immediate feedback
      await expect(errorContainer).toContainText(/Error/i); // Verify error content
    });

    await test.step('10. Verify that the system halts submission and prevents navigation to /checkout-step-two.html when fields are blank.', async () => {
      const currentUrl = page.url();
      expect(currentUrl).not.toContain('checkout-step-two.html'); // Verify navigation prevention
      const inputFields = page.locator('input[type="text"]');
      await expect(inputFields.first()).toBeFocused(); // Verify focus on error field
    });
  });
});
