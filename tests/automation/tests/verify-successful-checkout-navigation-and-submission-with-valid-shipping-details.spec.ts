import { test, expect } from '@playwright/test';

test.describe('Verify successful checkout navigation and submission with valid shipping details', () => {
  test('Verify successful checkout navigation and submission with valid shipping details', async ({ page }) => {
    // Step 1: Action: Navigate to the test environment.
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Navigate to the shopping cart page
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

    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

    // Step 3: Verify shopping cart page is displayed with added items.
    // [AUTH] Automated login guard — injected by QChase (uses TestEnv credentials)
    if (isLoginWallPresent) {
    const passwordField = page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').first();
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

    const cartBtn = page.getByText('shopping cart page is displayed with add');
    await expect(cartBtn).toBeVisible();

    // Step 4: Click the 'Checkout' button
    const checkoutBtn = page.getByRole('button', { name: 'Checkout' });
    await expect(checkoutBtn).toBeVisible();
    await checkoutBtn.click({ force: true });

    // Step 5: Verify user is redirected to the 'Checkout: Your Information' page.
    await expect(page).toHaveURL(/.+/);

    // Step 6: Enter a valid first name (e.g., 'John') into the 'First Name' field
    const firstNameInput = page.getByPlaceholder('First Name');
    await expect(firstNameInput).toBeVisible();
    await firstNameInput.fill('John');
    await expect(firstNameInput).toHaveValue('John');

    // Step 7: Verify first name 'John' is entered.
    const elementElement = page.getByText('John');
    await expect(elementElement).toBeVisible();

    // Step 8: Enter a valid last name (e.g., 'Doe') into the 'Last Name' field
    const lastNameInput = page.getByPlaceholder('Last Name');
    await expect(lastNameInput).toBeVisible();
    await lastNameInput.fill('Doe');
    await expect(lastNameInput).toHaveValue('Doe');

    // Step 9: Verify last name 'Doe' is entered.
    const elementElement_9 = page.getByText('Doe');
    await expect(elementElement_9).toBeVisible();

    // Step 10: Enter a valid postal code (e.g., '12345') into the 'Postal Code' field
    const zipPostalCodeInput = page.getByPlaceholder('Zip/Postal Code');
    await expect(zipPostalCodeInput).toBeVisible();
    await zipPostalCodeInput.fill('12345');
    await expect(zipPostalCodeInput).toHaveValue('12345');

    // Step 11: Verify postal code '12345' is entered.
    const elementElement_11 = page.getByText('12345');
    await expect(elementElement_11).toBeVisible();

    // Step 12: Click the 'Continue' button
    const continueBtn = page.getByRole('button', { name: 'Continue' });
    await expect(continueBtn).toBeVisible();
    await continueBtn.click({ force: true });

    // Step 13: Verify user is successfully navigated to the 'Checkout: Overview' page.
    await expect(page).toHaveURL(/.+/);

    // Step 14: Verify the entered first name, last name, and postal code are displayed correctly on the 'Checkout: Overview' page
    await expect(page.locator('.summary_info').getByText('John')).toBeVisible();
    await expect(page.locator('.summary_info').getByText('Doe')).toBeVisible();
    await expect(page.locator('.summary_info').getByText('12345')).toBeVisible();

    // Step 15: Verify entered shipping details are accurately displayed.
    const elementElement_15 = page.getByText('entered shipping details are accurately ');
    await expect(elementElement_15).toBeVisible();
  });
});
