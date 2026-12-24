// Synced from QChase Automation Studio (Script ID: 77124f7a-20d8-4e23-86af-9b7eb685a270)
import { test, expect } from '@playwright/test';

test('Purchase_Sauce_Labs_Backpack_and_Bike_Light', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to target environment
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click 'Add to cart' for Sauce Labs Backpack
  // [AUTH] Automated login guard — injected by QChase (uses TestEnv credentials)
  const _userField = page.locator('#user-name, #username, input[type="text"][name*="user" i], input[type="email"], input[name*="user" i], input[placeholder*="user" i], input[data-test*="user" i], input[data-testid*="user" i]').first();
  let _passField = page.locator('#password, input[type="password"], input[data-test*="pass" i], input[data-testid*="pass" i]').first();
  if (await _userField.isVisible().catch(() => false) || await _passField.isVisible().catch(() => false)) {
    console.log('🔐 [AUTH] Active login wall detected. Performing automated login with TestEnv credentials...');
      if (!await page.locator('input[type="password"]').isVisible().catch(() => false)) {
      await page.goto(BASE_URL, { waitUntil: 'load', timeout: 30000 });
      await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    }
    const _user = TestEnv.USERNAME;
    const _pass = TestEnv.PASSWORD;
    if (_user && await _userField.isVisible().catch(() => false)) {
      await _userField.fill(_user);
      if (!await _passField.isVisible().catch(() => false)) {
        const _nextBtn = page.locator('button:has-text("Next"), button:has-text("Continue"), input[value*="Next" i], button[type="submit"], #login-button').first();
        if (await _nextBtn.isVisible().catch(() => false)) await _nextBtn.click().catch(() => {});
        else await _userField.press('Enter').catch(() => {});
        await page.waitForSelector('#password, input[type="password"], input[data-test*="pass" i]', { state: 'visible', timeout: 7000 }).catch(() => {});
        _passField = page.locator('#password, input[type="password"], input[data-test*="pass" i]').first();
      }
    }
    if (_pass && await _passField.isVisible().catch(() => false)) await _passField.fill(_pass);
    const _consentBox = page.locator('input[type="checkbox"][required], input[type="checkbox"][aria-required="true"], input[type="checkbox"][name*="agree" i], input[type="checkbox"][name*="term" i]').first();
    if (await _consentBox.isVisible().catch(() => false) && !await _consentBox.isChecked().catch(() => true)) await _consentBox.check({ force: true }).catch(() => {});
    const _submitBtn = page.locator('#login-button, button[type="submit"], input[type="submit"], [data-test="login-button"], button:has-text("Login"), button:has-text("Sign In"), button:has-text("Log In")').first();
    await _submitBtn.click({ force: true, timeout: 5000 }).catch(() => {});
    await page.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(500);
  }

  const addToCartBtn = page.locator('.inventory_item, .product-card, [class*="item" i], [class*="card" i], tr, li').filter({ hasText: 'Sauce Labs Backpack' }).locator('[data-test^="add-to-cart"], button:has-text("Add to cart")').first();
  await expect(addToCartBtn).toBeVisible();
  await addToCartBtn.click({ force: true });

  // Step 3: Click 'Add to cart' for Sauce Labs Bike Light
  const addToCartBtn_3 = page.locator('.inventory_item, .product-card, [class*="item" i], [class*="card" i], tr, li').filter({ hasText: 'Sauce Labs Bike Light' }).locator('[data-test^="add-to-cart"], button:has-text("Add to cart")').first();
  await expect(addToCartBtn_3).toBeVisible();
  await addToCartBtn_3.click({ force: true });

  // Step 4: Click the shopping cart icon
  const cartBtn = page.locator('.shopping_cart_link, [data-test="shopping-cart-link"]').first();
  await expect(cartBtn).toBeVisible();
  await cartBtn.click({ force: true });

  // Step 5: Click the 'Checkout' button
  const checkoutBtn = page.locator('#checkout, [data-test="checkout"], button:has-text("Checkout")').first();
  await expect(checkoutBtn).toBeVisible();
  await checkoutBtn.click({ force: true });

  // Step 6: Fill checkout details with First Name '{{FIRST_NAME}}', Last Name '{{LAST_NAME}}', and Zip '{{ZIP_POSTAL_CODE}}'
  const firstName = page.locator('#first-name');
  const lastName = page.locator('#last-name');
  const zipCode = page.locator('#postal-code');

  await expect(firstName).toBeVisible();
  await firstName.fill('{{FIRST_NAME}}');

  await expect(lastName).toBeVisible();
  await lastName.fill('{{LAST_NAME}}');

  await expect(zipCode).toBeVisible();
  await zipCode.fill('{{ZIP_POSTAL_CODE}}');

  // Step 7: Click the 'Continue' button
  const btnElement = page.locator('#continue, [data-test="continue"], button:has-text("Continue")').first();
  await expect(btnElement).toBeVisible();
  await btnElement.click({ force: true });

  // Step 8: Verify the order total is '$39.98'
  const elementElement = page.getByText('$39.98', { exact: false }).first();
  await expect(elementElement).toBeVisible();

  // Step 9: Click the 'Finish' button
  const btnElement_9 = page.locator('#finish, [data-test="finish"], button:has-text("Finish")').first();
  await expect(btnElement_9).toBeVisible();
  await btnElement_9.click({ force: true });

  // Step 10: Verify the successful dispatch banner 'Thank you for your order!' is visible
  const messageElement = page.locator('.complete-header, [data-test="complete-header"]').or(page.getByText('Thank you for your order', { exact: false }));
  await expect(messageElement).toBeVisible({ timeout: 5000 });
});
