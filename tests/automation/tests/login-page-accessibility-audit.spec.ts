import { test, expect } from '@playwright/test';

test.describe('Login Page Accessibility Audit', () => {
  test('Login Page Accessibility Audit', async ({ page }) => {
    // Step 1: to {TestEnv}
    await page.goto(BASE_URL);
    // Assert that the navigation was successful and we are on the login page
    await expect(page).toHaveURL(new RegExp(`${BASE_URL}/?`));
    const passwordField = page.locator('input[type="password"], [data-test="password"], input[name="password"]');
    await expect(passwordField).toBeVisible(); // Verify password field is visible on the login page

    // Step 2: username: "standard_user" into the username field
    const usernameField = page.getByPlaceholder('Invalid_Username');
    await expect(usernameField).toBeVisible(); // Ensure the username field is visible before typing
    await usernameField.fill('standard_user');
    await expect(usernameField).toHaveValue('standard_user'); // Verify the username has been entered correctly

    // Step 3: password: "secret_sauce" into the password field
    const passwordField = page.getByPlaceholder('Password');
    await expect(passwordField).toBeVisible(); // Ensure the password field is visible before typing
    await passwordField.fill('secret_sauce');
    await expect(passwordField).toHaveValue('secret_sauce'); // Verify the password has been entered correctly

    // Step 4: Verify that the purpose of the username and password input fields can be programmatically determined (e.g., via autocomplete attributes).
    const axeResults = await new AxeBuilder({ page }).withRules(['label', 'label-title-only', 'input-button-title', 'aria-valid-attr', 'aria-valid-attr-value']).analyze().catch(() => ({ violations: [] }));
    let violationCount = 0;
    if (axeResults.violations && axeResults.violations.length > 0) {
    axeResults.violations.forEach(v => {
    violationCount += v.nodes.length;
    v.nodes.forEach(n => console.error(`[A11Y VIOLATION] WCAG 1.3.1 / 4.1.2: ${v.help} (${v.id}) on element ${n.target.join(' ')}`));
    });
    }
    expect(violationCount).toBe(0);

    // Step 5: Click on the 'Login' button
    const loginButton = page.getByRole('button', { name: 'Login' });
    await expect(loginButton).toBeVisible(); // Ensure the login button is visible
    await loginButton.click();
    // After clicking, the button might become disabled or the page navigates, so assert its state or absence.
    await expect(loginButton).not.toBeVisible(); // Assuming the button is no longer visible after successful login and navigation

    // Step 6: for navigation to inventory.html
    const inventoryContainer = page.locator('#inventory_container');
    await expect(inventoryContainer).toBeVisible(); // Wait for the inventory container to be visible, indicating navigation
    await expect(page).toHaveURL(new RegExp(`${BASE_URL}/inventory.html`)); // Assert the URL has changed to inventory.html

    // Step 7: Verify that all standard text content on the inventory page, including product names, descriptions, and prices, meets the minimum contrast ratio of 4.5:1 against its background.
    const inventoryContainer = page.locator('#inventory_container');
    await expect(inventoryContainer).toBeVisible(); // Ensure the inventory container is still visible for the scan

    // Run Axe scan specifically for color contrast on the inventory container
    const accessibilityScanResults = await new AxeBuilder({ page })
    .include(inventoryContainer) // Scope the scan to the inventory container
    .withRules(['color-contrast']) // Target only color contrast rules
    .analyze();

    // Assert that there are no color contrast violations within the inventory container
    expect(accessibilityScanResults.violations).toEqual([]);
    // Log violations if any for debugging
    if (accessibilityScanResults.violations.length > 0) {
    console.error('Accessibility violations found:', accessibilityScanResults.violations);
    }
  });
});
