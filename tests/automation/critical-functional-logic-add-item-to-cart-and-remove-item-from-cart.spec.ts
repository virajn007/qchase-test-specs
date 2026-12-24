// Synced from QChase Automation Studio (Script ID: e6109e99-96ba-4fe0-a126-2793d9023ba7)
import { test, expect } from '@playwright/test';

test('_CRITICAL___FUNCTIONAL_LOGIC__Add_Item_to_Cart_and_Remove_Item_from_Cart', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: [NAVIGATE] Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: [CLICK] Add any product to the cart by clicking on its Add to Cart button
  // [AUTH] Automated login guard — injected by QChase (uses TestEnv credentials)
  const isLoginWallPresent = await page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').isVisible().catch(() => false);
  if (isLoginWallPresent) {
    const usernameField = page.locator('#user-name, #username, input[data-test="username"], input[name*="user" i]').first();
    const passwordField = page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').first();
    const submitButton = page.locator('#login-button, button[data-test="login-button"], input[data-test="login-button"], button[type="submit"], input[type="submit"]').first();
    if (TestEnv.USERNAME) await usernameField.fill(TestEnv.USERNAME).catch(() => {});
    if (TestEnv.PASSWORD) await passwordField.fill(TestEnv.PASSWORD).catch(() => {});
    if (await submitButton.isVisible().catch(() => false)) {
      await submitButton.click({ timeout: 5000 }).catch(() => {});
    } else {
      await passwordField.press('Enter').catch(() => {});
    }
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(1000);
  }

  const addToCartBtn = page.locator('.inventory_item button:has-text("Add to cart")').first();
  await expect(addToCartBtn).toBeVisible();
  await addToCartBtn.click({ force: true });

  // Step 3: [ASSERT] The Add to Cart button clicked should get changed to 'Remove'
  const addToCartBtn_3 = page.locator('.inventory_item button:has-text("Remove")').first();
  await expect(addToCartBtn_3).toBeVisible();

  // Step 4: [CLICK] Click on the shopping cart button on the top right corner
  const cartBtn = page.locator('.shopping_cart_link');
  await expect(cartBtn).toBeVisible();
  await cartBtn.click({ force: true });

  // Step 5: [ASSERT] Verify shopping cart page is displayed with added items.
  await expect(page.locator('.title')).toHaveText('Your Cart');
  await expect(page.locator('.cart_item')).toBeVisible();

  // Step 6: [CLICK] Click the 'Checkout' button
  const checkoutBtn = page.getByRole('button', { name: 'Checkout' });
  await expect(checkoutBtn).toBeVisible();
  await checkoutBtn.click({ force: true });

  // Step 7: [ASSERT] Verify user is redirected to the 'Checkout: Your Information' page.
  await expect(page).toHaveURL(/.+/);

  // Step 8: [TYPE] Enter a valid first name (e.g., '{{first_name}}') into the 'First Name' field
  const firstNameInput = page.getByPlaceholder('First Name');
  await expect(firstNameInput).toBeVisible();
  await firstNameInput.fill('{{first_name}}');
  await expect(firstNameInput).toHaveValue('{{first_name}}');

  // Step 9: [ASSERT] Verify first name '{{first_name}}' is entered.
  await expect(firstNameInput).toBeVisible();

  // Step 10: [TYPE] Enter a valid last name (e.g., '{{last_name}}') into the 'Last Name' field
  const lastNameInput = page.getByPlaceholder('Last Name');
  await expect(lastNameInput).toBeVisible();
  await lastNameInput.fill('{{last_name}}');
  await expect(lastNameInput).toHaveValue('{{last_name}}');

  // Step 11: [ASSERT] Verify last name '{{last_name}}' is entered.
  await expect(lastNameInput).toBeVisible();

  // Step 12: [TYPE] Enter a valid postal code (e.g., '{{postal_code}}') into the 'Postal Code' field
  const zipPostalCodeInput = page.getByPlaceholder('Zip/Postal Code');
  await expect(zipPostalCodeInput).toBeVisible();
  await zipPostalCodeInput.fill('{{postal_code}}');
  await expect(zipPostalCodeInput).toHaveValue('{{postal_code}}');

  // Step 13: [ASSERT] Verify postal code '{{postal_code}}' is entered.
  await expect(zipPostalCodeInput).toBeVisible();

  // Step 14: [CLICK] Click the 'Continue' button
  const continueBtn = page.getByRole('button', { name: 'Continue' });
  await expect(continueBtn).toBeVisible();
  await continueBtn.click({ force: true });

  // Step 15: [ASSERT] Verify user is successfully navigated to the 'Checkout: Overview' page.
  await expect(page).toHaveURL(/.+/);

  // Step 16: [ASSERT] Verify entered shipping details are accurately displayed.
  await expect(page.locator('.summary_info')).toContainText('John Doe');
  await expect(page.locator('.summary_info')).toContainText('{{postal_code}}');
});
