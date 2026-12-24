// Synced from QChase Automation Studio (Script ID: 48cea9c8-c49d-47fc-8e5e-69af83341033)
import { test, expect } from '@playwright/test';

test('Checkout_Form_Field_Usability_Audit__Cautious_First_Time_Buyer_', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
  const TestEnv = {
    URL: BASE_URL,
  };

  // Step 1: [NAVIGATE] Navigate to {TestEnv}
  await page.goto(BASE_URL, { waitUntil: 'load', timeout: 60000 });

  // Step 2: [TYPE] Enter 'standard_user' into #user-name [page.locator('#user-name')]
  await page.locator('#user-name').fill('standard_user');

  // Step 3: [TYPE] Enter 'secret_sauce' into #password [page.getByPlaceholder('Password')]
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // Step 4: [CLICK] Click on the #login-button [page.locator('#login-button')]
  await page.locator('#login-button').click({ force: true });

  // Step 5: [CLICK] Click on the #add-to-cart-sauce-labs-backpack button [page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' }).getByRole('button', { name: /add to cart/i })]
  await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' }).getByRole('button', { name: /add to cart/i }).click({ force: true });


});
