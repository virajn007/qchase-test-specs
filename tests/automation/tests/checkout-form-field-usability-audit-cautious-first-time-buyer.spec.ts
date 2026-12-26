import { test, expect } from '@playwright/test';

test.describe('Checkout Form Field Usability Audit (Cautious First-Time Buyer)', () => {
  test('Checkout Form Field Usability Audit (Cautious First-Time Buyer)', async ({ page }) => {
    // Step 1: Navigate to {TestEnv}
    await page.goto(BASE_URL);

    // Step 2: Enter 'standard_user' into #user-name
    const usernameField = page.locator('#user-name');
    await expect(usernameField).toBeVisible(); // Ensure input is ready for interaction
    await usernameField.fill((process.env.TEST_USERNAME || ''));
    await expect(usernameField).toHaveValue((process.env.TEST_USERNAME || '')); // Verify input state

    // Step 3: Enter 'secret_sauce' into #password
    const passwordField = page.getByPlaceholder('Password');
    await expect(passwordField).toBeVisible(); // Ensure input is ready for interaction
    await passwordField.fill((process.env.TEST_PASSWORD || ''));
    await expect(passwordField).toHaveAttribute('type', 'password'); // Verify security masking

    // Step 4: Click on the #login-button
    const loginBtn = page.locator('#login-button');
    await expect(loginBtn).toBeEnabled(); // Ensure button is interactive
    await loginBtn.click();
    await expect(page).toHaveURL(/.*inventory.html/); // Verify successful navigation

    // Step 5: Click on the #add-to-cart-sauce-labs-backpack button
    const addBtn = page.locator('#add-to-cart-sauce-labs-backpack');
    await expect(addBtn).toBeVisible(); // Ensure product is available
    await addBtn.click();
    const removeBtn = page.locator('#remove-sauce-labs-backpack');
    await expect(removeBtn).toBeVisible(); // Verify state transition to remove button

    // Step 6: Click on the .shopping_cart_link
    const cartLink = page.locator('.shopping_cart_link');
    await expect(cartLink).toBeVisible(); // Ensure cart is accessible
    await cartLink.click();
    await expect(page).toHaveURL(/.*cart.html/); // Verify navigation to cart

    // Step 7: Click on the #checkout button
    const checkoutBtn = page.locator('#checkout');
    await expect(checkoutBtn).toBeVisible(); // Ensure checkout is reachable
    await checkoutBtn.click();
    await expect(page).toHaveURL(/.*checkout-step-one.html/); // Verify transition to checkout form

    // Step 8: Verify that the form fields #first-name, #last-name, and #postal-code are clearly labeled and intuitive for the user.
    const firstName = page.locator('#first-name');
    const lastName = page.locator('#last-name');
    const zipCode = page.locator('#postal-code');
    await expect(firstName).toBeVisible(); // Verify field existence
    await expect(lastName).toBeVisible(); // Verify field existence
    await expect(zipCode).toBeVisible(); // Verify field existence
    await expect(page.getByText('Checkout: Your Information')).toBeVisible(); // Verify context header

    // Step 9: Verify that the checkout form uses standard input IDs (#first-name, #last-name, #postal-code) consistent with industry standards.
    const firstName = page.locator('#first-name');
    const lastName = page.locator('#last-name');
    const zipCode = page.locator('#postal-code');
    await expect(firstName).toHaveAttribute('id', 'first-name'); // Verify standard ID
    await expect(lastName).toHaveAttribute('id', 'last-name'); // Verify standard ID
    await expect(zipCode).toHaveAttribute('id', 'postal-code'); // Verify standard ID
  });
});
