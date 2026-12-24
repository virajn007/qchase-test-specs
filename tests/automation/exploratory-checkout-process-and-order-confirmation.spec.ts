// Synced from QChase Automation Studio (Script ID: ff0e8c81-cc3f-450c-b49c-a8ee060b3e69)
import { test, expect } from '@playwright/test';

test('_Exploratory__Checkout_Process_and_Order_Confirmation', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: to {TestEnv}
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Expected: Successful execution
  if (await page.locator('input[type="password"], [data-test="password"], input[name="password"], #password').first().isVisible().catch(() => false)) {
      if (!await page.locator('input[type="password"]').isVisible().catch(() => false)) {
      await page.goto(BASE_URL, { waitUntil: 'load', timeout: 30000 });
      await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    }
    const _userField = page.locator('#user-name, #username, input[type="text"][name*="user" i], input[type="email"], input[name*="user" i], input[placeholder*="user" i], [data-test*="user" i], [data-testid*="user" i]').first();
    const _passField = page.locator('#password, input[type="password"], [data-test*="pass" i], [data-testid*="pass" i]').first();
    const _submitBtn = page.locator('#login-button, button[type="submit"], input[type="submit"], button:has-text("Login"), button:has-text("Sign In"), [data-test*="login" i], [data-testid*="login" i]').first();
    const _user = TestEnv.USERNAME || "standard_user";
    const _pass = TestEnv.PASSWORD || "secret_sauce";
    if (_user) await _userField.fill(_user);
    if (_pass) await _passField.fill(_pass);
    await _submitBtn.click({ timeout: 5000 }).catch(() => {});
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
  }

  await expect(page).toHaveURL(/.*saucedemo.com\/inventory.html/i);

  // Step 3: Click on the 'Add to Cart' button for 'Sauce Labs Backpack'.
  const addToCartBtn = page.getByTestId('add-to-cart-sauce-labs-backpack');
  await expect(addToCartBtn).toBeVisible();
  await addToCartBtn.click({ force: true });

  // Step 4: Expected: Successful execution
  const elementElement = page.locator('.shopping_cart_badge');
  await expect(elementElement).toBeVisible();

  // Step 5: Click on the shopping cart icon.
  const cartBtn = page.getByTestId('shopping-cart-link');
  await expect(cartBtn).toBeVisible();
  await cartBtn.click({ force: true });

  // Step 6: Expected: Successful execution
  const elementElement_6 = page.getByText('Your Cart');
  await expect(elementElement).toBeVisible();

  // Step 7: Click on the 'Checkout' button.
  const checkoutBtn = page.getByRole('button', { name: 'Checkout' });
  await expect(checkoutBtn).toBeVisible();
  await checkoutBtn.click({ force: true });

  // Step 8: Expected: Verify that the checkout form fields are standard (First Name, Last Name, Zip Code).
  await expect(page.getByPlaceholder('First Name')).toBeVisible();
  await expect(page.getByPlaceholder('Last Name')).toBeVisible();
  await expect(page.getByPlaceholder(/zip.*code/i)).toBeVisible();
});
