import { test, expect } from '@playwright/test';

test.describe('Checkout Validation and Error Handling (Efficiency-Focused Power User)', () => {
  test('Checkout Validation and Error Handling (Efficiency-Focused Power User)', async ({ page }) => {
    // Step 1: Navigate to {TestEnv}
    await page.goto(BASE_URL);
    await expect(page).toHaveURL(BASE_URL + '/'); // Ensure we are at the root

    // Step 2: Enter 'standard_user' into #user-name
    const usernameField = page.getByRole('textbox', { name: /username/i });
    await expect(usernameField).toBeVisible();
    await usernameField.fill((process.env.TEST_USERNAME || ''));
    await expect(usernameField).toHaveValue((process.env.TEST_USERNAME || '')); // Verify input persistence

    // Step 3: Enter 'secret_sauce' into #password
    const passwordField = page.getByRole('textbox', { name: /password/i });
    await expect(passwordField).toBeVisible();
    await passwordField.fill((process.env.TEST_PASSWORD || ''));
    await expect(passwordField).toHaveAttribute('type', 'password'); // Verify security masking

    // Step 4: Click on the #login-button
    const loginBtn = page.getByRole('button', { name: /login/i });
    await expect(loginBtn).toBeEnabled();
    await loginBtn.click();
    await expect(page).toHaveURL(/inventory.html/); // Verify successful navigation

    // Step 5: Click on the #add-to-cart-sauce-labs-backpack button
    const addBtn = page.getByRole('button', { name: /add to cart/i }).first();
    await expect(addBtn).toBeVisible();
    await addBtn.click();
    const removeBtn = page.getByRole('button', { name: /remove/i });
    await expect(removeBtn).toBeVisible(); // Verify state change to remove

    // Step 6: Click on the .shopping_cart_link
    const cartLink = page.locator('.shopping_cart_link');
    await expect(cartLink).toBeVisible();
    await cartLink.click();
    await expect(page).toHaveURL(/cart.html/); // Verify navigation to cart

    // Step 7: Click on the #checkout button
    const checkoutBtn = page.getByRole('button', { name: /checkout/i });
    await expect(checkoutBtn).toBeVisible();
    await checkoutBtn.click();
    await expect(page).toHaveURL(/checkout-step-one.html/); // Verify navigation to step one

    // Step 8: Click on the #continue button without entering any data
    const continueBtn = page.getByRole('button', { name: /continue/i });
    await expect(continueBtn).toBeVisible();
    await continueBtn.click();
    // No data entered, expecting validation trigger

    // Step 9: Verify that the .error-message-container appears immediately to inform the user of the missing fields.
    const errorContainer = page.locator('.error-message-container');
    await expect(errorContainer).toBeVisible(); // Verify immediate feedback
    await expect(errorContainer).toContainText(/Error/i); // Verify error content

    // Step 10: Verify that the system halts submission and prevents navigation to /checkout-step-two.html when fields are blank.
    const currentUrl = page.url();
    expect(currentUrl).not.toContain('checkout-step-two.html'); // Verify navigation prevention
    const inputFields = page.locator('input[type="text"]');
    await expect(inputFields.first()).toBeFocused(); // Verify focus on error field
  });
});
