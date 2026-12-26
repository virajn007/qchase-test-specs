import { test, expect } from '@playwright/test';

test.describe('Checkout Form Field Usability Audit (Cautious First-Time Buyer)', () => {
  test('Checkout Form Field Usability Audit (Cautious First-Time Buyer)', async ({ page }) => {
    // Step 1: Navigate to {TestEnv}
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Enter 'standard_user' into #user-name [page.locator('#user-name')]
    await page.locator('#user-name').fill('standard_user');

    // Step 3: Enter 'secret_sauce' into #password [page.getByPlaceholder('Password')]
    await page.getByPlaceholder('Password').fill('secret_sauce');

    // Step 4: Click on the #login-button [page.locator('#login-button')]
    await page.locator('#login-button').click({ force: true });

    // Step 5: Click on the #add-to-cart-sauce-labs-backpack button [page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' }).getByRole('button', { name: /add to cart/i })]
    await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' }).getByRole('button', { name: /add to cart/i }).click({ force: true });
  });
});
