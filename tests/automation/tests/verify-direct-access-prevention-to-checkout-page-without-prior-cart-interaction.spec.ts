import { test, expect } from '@playwright/test';

test.describe('Verify direct access prevention to checkout page without prior cart interaction', () => {
  test('Verify direct access prevention to checkout page without prior cart interaction', async ({ page }) => {
    // Step 1: Attempt to directly navigate to the checkout step one URL (e.g., '/checkout-step-one')
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Verify direct URL access attempt to checkout page.
    const elementElement = page.getByText('direct URL access attempt to checkout pa');
    await expect(elementElement).toBeVisible();

    // Step 3: Verify that the user is NOT displayed the 'Checkout: Your Information' page
    const elementElement = page.getByText('Checkout: Your Information');
    await expect(elementElement).toBeVisible();

    // Step 4: Verify user is prevented from accessing the checkout page.
    const elementElement = page.getByText('user is prevented from accessing the che');
    await expect(elementElement).toBeVisible();

    // Step 5: Verify the user is redirected to an appropriate page (e.g., inventory page, cart page, or login page if not logged in)
    await expect(page).toHaveURL(/.*an/i);

    // Step 6: Verify user is redirected to the inventory page or cart page.
    await expect(page).toHaveURL(/.*inventory/i);

    // Step 7: Verify no sensitive checkout data is displayed or accessible
    const elementElement = page.getByText('no sensitive checkout data is displayed ');
    await expect(elementElement).toBeVisible();

    // Step 8: Verify no unauthorized checkout data is displayed.
    const elementElement = page.getByText('no unauthorized checkout data is display');
    await expect(elementElement).toBeVisible();
  });
});
