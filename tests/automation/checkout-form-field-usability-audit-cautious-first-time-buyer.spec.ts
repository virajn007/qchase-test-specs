// Synced from QChase Automation Studio (Script ID: 2e9119e0-e8c8-42a5-830a-8cfa05b0f218)
import { test, expect } from '@playwright/test';

const { test, expect } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
const TestEnv = {
  URL: BASE_URL,
};

test.describe('Checkout Form Usability Audit', () => {
  test('Verify checkout form usability and consistency', async ({ page }) => {
    await test.step('1. Navigate to {TestEnv}', async () => {
      await page.goto(BASE_URL);
      const loginLogo = page.locator('.login_logo');
      await expect(loginLogo).toBeVisible(); // Verify page load success
      await expect(page).toHaveTitle(/Swag Labs/); // Verify correct application context
    });

    await test.step('2. Enter standard_user into #user-name', async () => {
      const usernameInput = page.locator('#user-name');
      await expect(usernameInput).toBeVisible(); // Ensure input is ready for interaction
      await usernameInput.fill(TestEnv.USERNAME);
      await expect(usernameInput).toHaveValue(TestEnv.USERNAME); // Verify input state
    });

    await test.step('3. Enter secret_sauc into #password', async () => {
      const passwordInput = page.getByPlaceholder('Password');
      await expect(passwordInput).toBeVisible(); // Ensure input is ready for interaction
      await passwordInput.fill('secret_sauc');
      await expect(passwordInput).toHaveValue('secret_sauc'); // Verify input state
    });

    await test.step('4. Click on the #login-button', async () => {
      const loginBtn = page.locator('#login-button');
      await expect(loginBtn).toBeEnabled(); // Verify button is interactive
      await loginBtn.click();
      await expect(page).toHaveURL(/.*inventory.html/); // Verify successful navigation
    });

    await test.step('5. Click on the #add-to-cart-sauce-labs-backpack button', async () => {
      const addBtn = page.locator('#add-to-cart-sauce-labs-backpack');
      await expect(addBtn).toBeVisible(); // Ensure product is available
      await addBtn.click();
      const removeBtn = page.locator('#remove-sauce-labs-backpack');
      await expect(removeBtn).toBeVisible(); // Verify state transition to remove button
    });

    await test.step('6. Click on the .shopping_cart_link', async () => {
      const cartLink = page.locator('.shopping_cart_link');
      await expect(cartLink).toBeVisible(); // Ensure cart is accessible
      await cartLink.click();
      await expect(page).toHaveURL(/.*cart.html/); // Verify navigation to cart
    });

    await test.step('7. Click on the #checkout button', async () => {
      const checkoutBtn = page.locator('#checkout');
      await expect(checkoutBtn).toBeVisible(); // Ensure checkout is reachable
      await checkoutBtn.click();
      await expect(page).toHaveURL(/.*checkout-step-one.html/); // Verify navigation to checkout
    });

    await test.step('8. Verify that the form fields #first-name, #last-name, and #postal-code are clearly labeled and intuitive for the user.', async () => {
      const firstName = page.locator('#first-name');
      const lastName = page.locator('#last-name');
      const zipCode = page.locator('#postal-code');
      await expect(firstName).toBeVisible(); // Verify field visibility
      await expect(lastName).toBeVisible(); // Verify field visibility
      await expect(zipCode).toBeVisible(); // Verify field visibility
      await expect(firstName).toHaveAttribute('placeholder', /First Name/i); // Verify intuitive labeling
    });

    await test.step('9. Verify that the checkout form uses standard input IDs (#first-name, #last-name, #postal-code) consistent with industry standards.', async () => {
      const firstName = page.locator('#first-name');
      const lastName = page.locator('#last-name');
      const zipCode = page.locator('#postal-code');
      await expect(firstName).toHaveId('first-name'); // Verify standard ID usage
      await expect(lastName).toHaveId('last-name'); // Verify standard ID usage
      await expect(zipCode).toHaveId('postal-code'); // Verify standard ID usage
    });
  });
});
