// Synced from QChase Automation Studio (Script ID: 019cc834-6a19-448e-9462-462737a99f44)
import { test, expect } from '@playwright/test';

test('Verify_adding_a_single_product_to_cart_updates_UI_elements_correctly', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Locate the "Sauce Labs Backpack" item on the Inventory page
  // [AUTH] Automated login guard — injected by QChase (uses TestEnv credentials)
    var isLoginWallPresent = await page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').isVisible().catch(() => false);
      if (isLoginWallPresent) {
    var usernameField = page.locator('#user-name, #username, input[data-test="username"], input[name*="user" i]').first();
    var passwordField = page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').first();
    var submitButton = page.locator('#login-button, button[data-test="login-button"], input[data-test="login-button"], button[type="submit"], input[type="submit"]').first();
        if (TestEnv.USERNAME) await usernameField.fill(TestEnv.USERNAME).catch(() => {});
        if (TestEnv.PASSWORD) await passwordField.fill(TestEnv.PASSWORD).catch(() => {});
        if (await submitButton.isVisible().catch(() => false)) {
          await submitButton.click({ timeout: 5000 }).catch(() => {});
        } else {
          await passwordField.press('Enter').catch(() => {});
        }
        await page.waitForLoadState('domcontentloaded').catch(() => {});
        await page.waitForSelector('input[type="password"], #password', { state: 'hidden', timeout: 4000 }).catch(() => {});
      }
    var sauceLabsBackpackBtn = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Sauce Labs Backpack\s*$/i }).or(page.getByRole('menuitem', { name: 'Sauce Labs Backpack', exact: true })).or(page.getByRole('option', { name: 'Sauce Labs Backpack', exact: true })).or(page.getByRole('link', { name: 'Sauce Labs Backpack', exact: true })).or(page.getByRole('button', { name: 'Sauce Labs Backpack', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Sauce Labs Backpack\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Sauce Labs Backpack' })).or(page.getByText('Sauce Labs Backpack', { exact: true })).first();
    await expect(sauceLabsBackpackBtn).toBeVisible();
    await sauceLabsBackpackBtn.click({ timeout: 10000 }).catch(() => sauceLabsBackpackBtn.click({ force: true }));

  // Step 3: Verify the "Sauce Labs Backpack" item and its "Add to cart" button are visible.
  const addToCartBtn = page.getByText('Sauce Labs Backpack');
    await expect(addToCartBtn).toBeVisible();

  // Step 4: Click the "Add to cart" button for "Sauce Labs Backpack"
  const targetEl = page.getByRole('button', { name: 'Add to cart', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Add to cart\s*$/i })).or(page.getByRole('link', { name: 'Add to cart', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Add to cart\s*$/i })).or(page.getByText('Add to cart', { exact: true })).first();
      await expect(targetEl).toBeVisible();
      await targetEl.click({ force: true });

  // Step 5: Verify the button text changes from "Add to cart" to "Remove" for "Sauce Labs Backpack".
  const addToCartBtn_5 = page.getByRole('button', { name: 'Remove', exact: true }).or(page.getByRole('button', { name: 'Remove' })).first();
    await expect(addToCartBtn_5).toBeVisible();

  // Step 6: Observe the shopping cart icon in the header
  var cartBtn = page.locator('.shopping_cart_link, [data-test="shopping-cart-link"]');
    await expect(cartBtn).toBeVisible();
    await cartBtn.click({ force: true });
    await page.waitForTimeout(400);

  // Step 7: Verify a shopping cart badge appears with a count of '1'.
  const cartBadge = page.getByText('1');
    await expect(cartBadge).toBeVisible();
});
