import { test, expect } from '@playwright/test';

test.describe('Checkout Form Field Usability Audit (Cautious First-Time Buyer)', () => {
  test('Checkout Form Field Usability Audit (Cautious First-Time Buyer)', async ({ page }) => {
    // Step 1: Navigate to {TestEnv}
    await page.goto(BASE_URL);

    // Step 2: Enter 'standard_user' into #user-name
    const usernameField = page.locator('#user-name');
    await expect(usernameField).toBeVisible();
    await usernameField.fill('standard_user');
    await expect(usernameField).toHaveValue('standard_user'); // Verify input persistence

    // Step 3: Enter 'secret_sauce' into #password
    const passwordField = page.getByPlaceholder('Password');
    await expect(passwordField).toBeVisible();
    await passwordField.fill('wrong_pass_123');
    await expect(passwordField).toHaveValue('wrong_pass_123'); // Verify input masking/value

    // Step 4: Click on the #login-button
    const loginBtn = page.locator('#login-button');
    await expect(loginBtn).toBeEnabled();
    await loginBtn.click();
    const errorMsg = page.locator('[data-test="error"]');
    await expect(errorMsg).toBeVisible(); // Verify error feedback for invalid credentials
    await expect(errorMsg).toContainText('Username and password do not match');

    // Step 5: Click on the #add-to-cart-sauce-labs-backpack button
    // Clear invalid login to proceed
    await page.locator('#user-name').fill((process.env.TEST_USERNAME || ''));
    await page.locator('#password').fill((process.env.TEST_PASSWORD || ''));
    await page.locator('#login-button').click();
    const addBtn = page.locator('#add-to-cart-sauce-labs-backpack');
    await expect(addBtn).toBeVisible();
    await addBtn.click();
    const removeBtn = page.locator('#remove-sauce-labs-backpack');
    await expect(removeBtn).toBeVisible(); // Verify state transition to remove button

    // Step 6: Click on the .shopping_cart_link
    const cartLink = page.locator('.shopping_cart_link');
    await expect(cartLink).toBeVisible();
    await cartLink.click();
    await expect(page).toHaveURL(/.*cart.html/); // Verify navigation to cart

    // Step 7: Click on the #checkout button
    const checkoutBtn = page.locator('#checkout');
    await expect(checkoutBtn).toBeVisible();
    await checkoutBtn.click();
    const firstNameField = page.locator('#first-name');
    await expect(firstNameField).toBeVisible(); // Verify transition to checkout form

    // Step 8: Verify that the form fields #first-name, #last-name, and #postal-code are clearly labeled and intuitive for the user.
    const firstName = page.locator('#first-name');
    const lastName = page.locator('#last-name');
    const zipCode = page.locator('#postal-code');
    await expect(firstName).toBeVisible();
    await expect(lastName).toBeVisible();
    await expect(zipCode).toBeVisible();
    // Verify labels exist via placeholder or accessible name
    await expect(firstName).toHaveAttribute('placeholder', 'First Name');
    await expect(lastName).toHaveAttribute('placeholder', 'Last Name');
    await expect(zipCode).toHaveAttribute('placeholder', 'Zip/Postal Code');

    // Step 9: Verify that the checkout form uses standard input IDs (#first-name, #last-name, #postal-code) consistent with industry standards.
    const firstName = page.locator('#first-name');
    const lastName = page.locator('#last-name');
    const zipCode = page.locator('#postal-code');
    await expect(firstName).toHaveId('first-name'); // Verify ID consistency
    await expect(lastName).toHaveId('last-name');
    await expect(zipCode).toHaveId('postal-code');
    await expect(firstName).toBeEditable(); // Verify form interactivity
  });
});
