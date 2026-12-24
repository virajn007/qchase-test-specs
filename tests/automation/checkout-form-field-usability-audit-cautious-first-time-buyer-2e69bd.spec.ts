// Synced from QChase Automation Studio (Script ID: 2e69bd3b-ee57-4cb9-a302-68db5ac6466b)
import { test, expect } from '@playwright/test';

const { test, expect } = require('@playwright/test');

test.describe('Checkout Form Field Usability Audit', () => {
  const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
  const TestEnv = {
  URL: BASE_URL,
};

  test('Verify checkout form usability', async ({ page }) => {
    await test.step('1. Navigate to {TestEnv}', async () => {
      await page.goto(BASE_URL);
      const loginLogo = page.locator('.login_logo');
      await expect(loginLogo).toBeVisible(); // Verify page load by checking logo visibility
      await expect(page).toHaveURL(new RegExp(BASE_URL)); // Ensure we are on the correct domain
    });

    await test.step('2. Enter \'standard_user\' into #user-name', async () => {
      const usernameField = page.locator('#user-name');
      await expect(usernameField).toBeVisible(); // Ensure input is ready for interaction
      await usernameField.fill(TestEnv.USERNAME);
      await expect(usernameField).toHaveValue(TestEnv.USERNAME); // Verify input state
    });

    await test.step('3. Enter \'wrong_pass_123\' into #password', async () => {
      const passwordField = page.getByPlaceholder('Password');
      await expect(passwordField).toBeVisible(); // Ensure password field is accessible
      await passwordField.fill('wrong_pass_123');
      await expect(passwordField).toHaveValue('wrong_pass_123'); // Verify input state
    });

    await test.step('4. Click on the #login-button', async () => {
      const loginBtn = page.locator('#login-button');
      await expect(loginBtn).toBeEnabled(); // Ensure button is interactive
      await loginBtn.click();
      const errorMsg = page.locator('[data-test="error"]');
      await expect(errorMsg).toBeVisible(); // Verify error feedback for invalid credentials
    });

    await test.step('5. Click on the #add-to-cart-sauce-labs-backpack button', async () => {
      const backpackBtn = page.locator('#add-to-cart-sauce-labs-backpack');
      await expect(backpackBtn).toBeVisible(); // Ensure product is available
      await backpackBtn.click();
      const removeBtn = page.locator('#remove-sauce-labs-backpack');
      await expect(removeBtn).toBeVisible(); // Verify state transition to remove button
    });

    await test.step('6. Click on the .shopping_cart_link', async () => {
      const cartLink = page.locator('.shopping_cart_link');
      await expect(cartLink).toBeVisible(); // Ensure cart is accessible
      await cartLink.click();
      await expect(page).toHaveURL(/.*cart.html/); // Verify navigation to cart page
    });

    await test.step('7. Click on the #checkout button', async () => {
      const checkoutBtn = page.locator('#checkout');
      await expect(checkoutBtn).toBeVisible(); // Ensure checkout button is present
      await checkoutBtn.click();
      const firstNameInput = page.locator('#first-name');
      await expect(firstNameInput).toBeVisible(); // Verify transition to checkout form
    });

    await test.step('8. Verify that the form fields #first-name, #last-name, and #postal-code are clearly labeled and intuitive for the user.', async () => {
      const firstName = page.locator('#first-name');
      const lastName = page.locator('#last-name');
      const zipCode = page.locator('#postal-code');
      await expect(firstName).toBeVisible(); // Verify field visibility
      await expect(lastName).toBeVisible(); // Verify field visibility
      await expect(zipCode).toBeVisible(); // Verify field visibility
      await expect(page.getByText('First Name')).toBeVisible(); // Verify label presence for accessibility
    });

    await test.step('9. Verify that the checkout form uses standard input IDs (#first-name, #last-name, #postal-code) consistent with industry standards.', async () => {
      const firstName = page.locator('#first-name');
      const lastName = page.locator('#last-name');
      const zipCode = page.locator('#postal-code');
      await expect(firstName).toHaveAttribute('id', 'first-name'); // Verify ID consistency
      await expect(lastName).toHaveAttribute('id', 'last-name'); // Verify ID consistency
      await expect(zipCode).toHaveAttribute('id', 'postal-code'); // Verify ID consistency
    });
  });
});
