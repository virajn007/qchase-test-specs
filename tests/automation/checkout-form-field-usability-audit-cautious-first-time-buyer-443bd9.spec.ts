// Synced from QChase Automation Studio (Script ID: 443bd991-141c-4923-8342-6392a903ae69)
import { test, expect } from '@playwright/test';

test('Checkout_Form_Field_Usability_Audit__Cautious_First_Time_Buyer_', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
  const TestEnv = {
    URL: BASE_URL,
  };

  // Step 1: [NAVIGATE] Navigate to {TestEnv}
  await page.goto(BASE_URL, { waitUntil: 'load', timeout: 60000 });

  // Step 2: [TYPE] Enter 'standard_user' into #user-name
  await page.getByPlaceholder('Username').fill('standard_user');

  // Step 3: [TYPE] Enter 'secret_sauce' into #password
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // Step 4: [CLICK] Click on the #login-button
  await page.locator('#login-button').click({ force: true });

  // Step 5: [CLICK] Click on the #add-to-cart-sauce-labs-backpack button
  await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' }).getByRole('button', { name: /add to cart/i }).click({ force: true });

  // Step 6: [CLICK] Click on the .shopping_cart_link
  await page.locator('.shopping_cart_link').click({ force: true });

  // Step 7: [CLICK] Click on the #checkout button
  await page.locator('#checkout').click({ force: true });

  // Step 8: [ASSERT] Verify that the form fields #first-name, #last-name, and #postal-code are clearly labeled and intuitive for the user.
  await expect(page.getByPlaceholder('First Name')).toBeVisible();
  await expect(page.getByPlaceholder('Last Name')).toBeVisible();
  await expect(page.getByPlaceholder('Zip/Postal Code')).toBeVisible();

  // Step 9: [ASSERT] Verify that the checkout form uses standard input IDs (#first-name, #last-name, #postal-code) consistent with industry standards.
  await expect(page.locator('#first-name')).toBeVisible();
  await expect(page.locator('#last-name')).toBeVisible();
  await expect(page.locator('#postal-code')).toBeVisible();


});
