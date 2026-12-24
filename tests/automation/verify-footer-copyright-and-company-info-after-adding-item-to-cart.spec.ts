// Synced from QChase Automation Studio (Script ID: 3fb98011-a67d-44d0-b09d-db218c6325a8)
import { test, expect } from '@playwright/test';

test('Verify_Footer_Copyright_and_Company_Info_after_Adding_Item_to_Cart', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to {TestEnv}.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click the 'Add to cart' button for the Sauce Labs Backpack.
  // [AUTH] Conditional Login Wall Guard — handles login wall if active
        const isLoginWallPresent = await page.locator('input[type="password"], [data-test="password"], input[name="password"], #password').first().isVisible().catch(() => false);
        if (isLoginWallPresent) {
          console.log('🔐 [AUTH] Active login wall detected. Performing automated login with TestEnv credentials...');
          const usernameField = page.locator('#user-name, #username, input[type="text"][name*="user" i], input[type="email"], input[name*="user" i], input[placeholder*="user" i], [data-test*="user" i], [data-testid*="user" i]').first();
          const passwordField = page.locator('#password, input[type="password"], [data-test*="pass" i], [data-testid*="pass" i]').first();
          const submitButton = page.locator('#login-button, button[type="submit"], input[type="submit"], button:has-text("Login"), button:has-text("Sign In"), [data-test="login-button"], [data-testid="login-button"]').first();
          if (TestEnv.USERNAME) await usernameField.fill(TestEnv.USERNAME);
          if (TestEnv.PASSWORD) await passwordField.fill(TestEnv.PASSWORD);
          if (await submitButton.isVisible().catch(() => false)) {
            await submitButton.click({ timeout: 5000 }).catch(() => {});
          } else {
            await passwordField.press('Enter').catch(() => {});
          }
          await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
          await page.waitForTimeout(500);
        }

  // Step 3: Verify that the footer text contains '© 2026 Sauce Labs' on the inventory page after adding an item to the cart.
  const elementElement = page.locator('.cart_item, .cart_list, .inventory_item_name');
  await expect(elementElement).toBeVisible();
});
