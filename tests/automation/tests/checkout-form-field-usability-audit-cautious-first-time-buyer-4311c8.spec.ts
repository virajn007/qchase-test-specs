import { test, expect } from '@playwright/test';

test.describe('Checkout Form Field Usability Audit (Cautious First-Time Buyer)', () => {
  test('Checkout Form Field Usability Audit (Cautious First-Time Buyer)', async ({ page }) => {
    // Step 1: Navigate to {TestEnv}
    await page.goto('https://www.saucedemo.com', { waitUntil: 'load', timeout: 60000 });

    // Step 2: Enter 'standard_user' into #user-name
    await page.getByPlaceholder('Username').fill('standard_user');

    // Step 3: Enter 'secret_sauce' into #password
    await page.getByPlaceholder('Password').fill('secret_sauce');

    // Step 4: Click on the #login-button
    await page.locator('#login-button').click({ force: true });

    // Step 5: Click on the #add-to-cart-sauce-labs-backpack button
    await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' }).getByRole('button', { name: /add to cart/i }).click({ force: true });

    // Step 6: Click on the .shopping_cart_link
    await page.locator('.shopping_cart_link').click({ force: true });

    // Step 7: Click on the #checkout button
    await page.locator('#checkout').click({ force: true });

    // Step 8: Verify that the form fields #first-name, #last-name, and #postal-code are clearly labeled and intuitive for the user.
    await expect(page.getByPlaceholder('First Name')).toBeVisible();
    await expect(page.getByPlaceholder('Last Name')).toBeVisible();
    await expect(page.getByPlaceholder('Zip/Postal Code')).toBeVisible();

    // Step 9: Verify that the checkout form uses standard input IDs (#first-name, #last-name, #postal-code) consistent with industry standards.
    await expect(page.locator('#first-name')).toBeVisible();
    await expect(page.locator('#last-name')).toBeVisible();
    await expect(page.locator('#postal-code')).toBeVisible();
  });
});
