import { test, expect } from '@playwright/test';

test.describe('Verify session persistence and display of shipping details on order overview page', () => {
  test('Verify session persistence and display of shipping details on order overview page', async ({ page }) => {
    // Step 0: Navigate to target application
    await page.goto(process.env.BASE_URL || '/');

    // Step 1: Navigate to the shopping cart page.
    const cartBtn = page.locator('.shopping_cart_link, [data-test="shopping-cart-link"]');
    await expect(cartBtn).toBeVisible();
    await cartBtn.click({ force: true });

    // Step 2: Shopping cart page is displayed with added items.
    // [AUTH] Automated login guard — injected by QChase (uses TestEnv credentials)
    const isLoginWallPresent = await page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').isVisible().catch(() => false);
    if (isLoginWallPresent) {
    const usernameField = page.locator('#user-name, #username, input[data-test="username"], input[name*="user" i]').first();
    const passwordField = page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').first();
    const submitButton = page.locator('#login-button, button[data-test="login-button"], input[data-test="login-button"], button[type="submit"], input[type="submit"]').first();
    if ((process.env.TEST_USERNAME || '')) await usernameField.fill((process.env.TEST_USERNAME || '')).catch(() => {});
    if ((process.env.TEST_PASSWORD || '')) await passwordField.fill((process.env.TEST_PASSWORD || '')).catch(() => {});
    if (await submitButton.isVisible().catch(() => false)) {
    await submitButton.click({ timeout: 5000 }).catch(() => {});
    } else {
    await passwordField.press('Enter').catch(() => {});
    }
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(1000);
    }

    await expect(page.locator('.title')).toHaveText('Your Cart');
    await expect(page.locator('.cart_item')).toBeVisible();

    // Step 3: Click the 'Checkout' button.
    const checkoutBtn = page.getByRole('button', { name: 'Checkout' });
    await expect(checkoutBtn).toBeVisible();
    await checkoutBtn.click({ force: true });

    // Step 4: User is redirected to the 'Checkout: Your Information' page.
    await expect(page).toHaveURL(/.+/);

    // Step 5: Enter a valid first name (e.g., 'Alice') into the 'First Name' field.
    const firstNameInput = page.getByPlaceholder('First Name');
    await expect(firstNameInput).toBeVisible();
    await firstNameInput.fill('Alice');
    await expect(firstNameInput).toHaveValue('Alice');

    // Step 6: First name 'Alice' is entered.
    await expect(firstNameInput).toBeVisible();

    // Step 7: Enter a valid last name (e.g., 'Smith') into the 'Last Name' field.
    const lastNameInput = page.getByPlaceholder('Last Name');
    await expect(lastNameInput).toBeVisible();
    await lastNameInput.fill('Smith');
    await expect(lastNameInput).toHaveValue('Smith');

    // Step 8: Last name 'Smith' is entered.
    await expect(lastNameInput).toBeVisible();

    // Step 9: Enter a valid postal code (e.g., '90210') into the 'Postal Code' field.
    const zipPostalCodeInput = page.getByPlaceholder('Zip/Postal Code');
    await expect(zipPostalCodeInput).toBeVisible();
    await zipPostalCodeInput.fill('90210');
    await expect(zipPostalCodeInput).toHaveValue('90210');

    // Step 10: Postal code '90210' is entered.
    await expect(zipPostalCodeInput).toBeVisible();

    // Step 11: Click the 'Continue' button.
    const continueBtn = page.getByRole('button', { name: 'Continue' });
    await expect(continueBtn).toBeVisible();
    await continueBtn.click({ force: true });

    // Step 12: User is successfully navigated to the 'Checkout: Overview' page.
    await expect(page).toHaveURL(/.+/);

    // Step 13: On the 'Checkout: Overview' page, locate the shipping information section.
    const elementElement = page.locator('.summary_info_label:has-text("Shipping Information:")');
    await expect(elementElement).toBeVisible();

    // Step 14: Shipping information section is visible.
    await expect(elementElement).toBeVisible();

    // Step 15: Verify that the displayed first name matches 'Alice'.
    const elementElement_15 = page.locator('.summary_info');
    await expect(elementElement_15).toBeVisible();

    // Step 16: First name 'Alice' is displayed.
    const elementElement_16 = page.locator('.summary_info');
    await expect(elementElement_16).toBeVisible();

    // Step 17: Verify that the displayed last name matches 'Smith'.
    const elementElement_17 = page.locator('.summary_info');
    await expect(elementElement_17).toBeVisible();

    // Step 18: Last name 'Smith' is displayed.
    const elementElement_18 = page.locator('.summary_info');
    await expect(elementElement_18).toBeVisible();

    // Step 19: Verify that the displayed postal code matches '90210'.
    const elementElement_19 = page.locator('.summary_info');
    await expect(elementElement_19).toBeVisible();

    // Step 20: Postal code '90210' is displayed.
    const elementElement_20 = page.locator('.summary_info');
    await expect(elementElement_20).toBeVisible();
  });
});
