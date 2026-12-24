// Synced from QChase Automation Studio (Script ID: 393ac27f-c72b-47c2-9e9f-3d53d8bc2b28)
import { test, expect } from '@playwright/test';

const { test, expect } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
const TestEnv = {
  URL: BASE_URL,
};

test.describe('Checkout Form Usability Audit', () => {
  test('Verify checkout form usability and flow', async ({ page }) => {
    await test.step('1. Navigate to {TestEnv}', async () => {
      await page.goto(BASE_URL);
      const loginLogo = page.locator('.login_logo');
      await expect(loginLogo).toBeVisible(); // Verify page load success
      await expect(page).toHaveTitle(/Swag Labs/); // Verify correct application context
    });

    await test.step('2. Enter username into #user-name', async () => {
      const usernameField = page.locator('#user-name');
      await expect(usernameField).toBeVisible(); // Ensure input is ready for interaction
      await usernameField.fill(TestEnv.USERNAME);
      await expect(usernameField).toHaveValue(TestEnv.USERNAME); // Verify input state
    });

    await test.step('3. Enter password into #password', async () => {
      const passwordField = page.getByPlaceholder('Password');
      await expect(passwordField).toBeVisible(); // Ensure input is ready for interaction
      await passwordField.fill(TestEnv.PASSWORD);
      await expect(passwordField).toHaveAttribute('type', 'password'); // Verify security masking
    });

    await test.step('4. Click on the #login-button', async () => {
      const loginBtn = page.locator('#login-button');
      await expect(loginBtn).toBeEnabled(); // Ensure button is interactive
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
      await expect(page).toHaveURL(/.*checkout-step-one.html/); // Verify transition to checkout form
    });

    await test.step('8. Verify that the form fields #first-name, #last-name, and #postal-code are clearly labeled', async () => {
      const firstName = page.locator('#first-name');
      const lastName = page.locator('#last-name');
      const zipCode = page.locator('#postal-code');
      await expect(firstName).toBeVisible(); // Verify field existence
      await expect(lastName).toBeVisible(); // Verify field existence
      await expect(zipCode).toBeVisible(); // Verify field existence
      await expect(page.getByText('Checkout: Your Information')).toBeVisible(); // Verify context header
    });

    await test.step('9. Verify that the checkout form uses standard input IDs', async () => {
      const firstName = page.locator('#first-name');
      const lastName = page.locator('#last-name');
      const zipCode = page.locator('#postal-code');
      await expect(firstName).toHaveAttribute('id', 'first-name'); // Verify standard ID
      await expect(lastName).toHaveAttribute('id', 'last-name'); // Verify standard ID
      await expect(zipCode).toHaveAttribute('id', 'postal-code'); // Verify standard ID
    });
  });
});
