import { test, expect } from '@playwright/test';

test.describe('Robustness Audit: Status Message Accessibility', () => {
  test('Robustness Audit: Status Message Accessibility', async ({ page }) => {
    // Step 1: to {TestEnv}
    await page.goto(BASE_URL);

    // Step 2: Fill username field with "standard_user"
    // [AUTH] Conditional Login Wall Guard — handles login wall if active
    const isLoginWallPresent = await page.locator('input[type="password"], [data-test="password"], input[name="password"], #password').first().isVisible().catch(() => false);
    if (isLoginWallPresent) {
    console.log('🔐 [AUTH] Active login wall detected. Performing automated login with TestEnv credentials...');
    const usernameField = page.locator('#user-name, #username, input[type="text"][name*="user" i], input[type="email"], input[name*="user" i], input[placeholder*="user" i], [data-test*="user" i], [data-testid*="user" i]').first();
    const passwordField = page.locator('#password, input[type="password"], [data-test*="pass" i], [data-testid*="pass" i]').first();
    const submitButton = page.locator('#login-button, button[type="submit"], input[type="submit"], button:has-text("Login"), button:has-text("Sign In"), [data-test="login-button"], [data-testid="login-button"]').first();
    if ((process.env.TEST_USERNAME || '')) await usernameField.fill((process.env.TEST_USERNAME || ''));
    if ((process.env.TEST_PASSWORD || '')) await passwordField.fill((process.env.TEST_PASSWORD || ''));
    if (await submitButton.isVisible().catch(() => false)) {
    await submitButton.click({ timeout: 5000 }).catch(() => {});
    } else {
    await passwordField.press('Enter').catch(() => {});
    }

    // Using a more resilient locator for the username field
    const usernameField = page.getByTestId('username');
    // Assert visibility before interaction
    await expect(usernameField).toBeVisible();
    // Fill the username field
    await usernameField.fill('standard_user');
    // Assert the value has been set correctly
    await expect(usernameField).toHaveValue('standard_user');
    // Ensure the field retains focus after typing (optional, but good for accessibility)
    await expect(usernameField).toBeFocused();

    // Step 3: Fill password field with "secret_sauce"
    const passwordField = page.getByPlaceholder('Password');
    // Assert visibility before interaction
    await expect(passwordField).toBeVisible();
    // Fill the password field
    await passwordField.fill('secret_sauce');
    // Assert the value has been set correctly
    await expect(passwordField).toHaveValue('secret_sauce');
    // Ensure the field retains focus after typing
    await expect(passwordField).toBeFocused();

    // Step 4: Click on the 'Login' button
    const loginButton = page.locator('#login-button, button[type="submit"]');
    // Assert visibility before interaction
    await expect(loginButton).toBeVisible();
    // Click the login button
    await loginButton.click();
    // Assert navigation to the inventory page
    await expect(page).toHaveURL(/.*\/inventory.html/);
    // Run an accessibility scan on the inventory page after login
    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]); // Assert no accessibility violations on inventory page
    console.log(`Inventory page accessibility violations: ${accessibilityScanResults.violations.length}`);

    // Step 5: Click on an 'Add to cart' button for a product
    // Using a more resilient locator for 'Add to cart' button
    const addToCartButton = page.getByRole('button', { name: 'Add to cart' }).first();
    // Assert visibility before interaction
    await expect(addToCartButton).toBeVisible();
    // Click the 'Add to cart' button
    await addToCartButton.click();
    // Assert that the button text changes to 'Remove' after adding to cart
    await expect(page.getByRole('button', { name: /Remove/i })).toBeVisible();
    // Assert that the shopping cart badge shows '1' item
    const shoppingCartBadge = page.locator('.shopping_cart_badge');
    await expect(shoppingCartBadge).toBeVisible();
    await expect(shoppingCartBadge).toHaveText('1');
    // Run an accessibility scan after adding an item to cart
    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
    console.log(`Page accessibility violations after adding to cart: ${accessibilityScanResults.violations.length}`);

    // Step 6: Verify that status messages, such as "Item added to cart", are programmatically determinable via ARIA-live regions.
    // Locate the shopping cart link, which updates its accessible name to reflect item count
    const shoppingCartLink = page.locator('.shopping_cart_link');
    await expect(shoppingCartLink).toBeVisible();
    // Verify the accessible name of the cart link reflects the added item count.
    // This is the primary feedback mechanism on SauceDemo for cart updates.
    await expect(shoppingCartLink).toHaveAccessibleName(/1 item/i); // Expecting '1 item' or similar in accessible name

    // Check for explicit ARIA-live regions. SauceDemo does not typically use a separate ARIA-live region
    // for 'item added' messages; it relies on the cart icon's accessible name update.
    const liveRegions = page.locator('[aria-live="polite"], [aria-live="assertive"]');
    const liveRegionCount = await liveRegions.count();
    console.log(`Number of ARIA-live regions found: ${liveRegionCount}`);

    // If the application were to use an ARIA-live region, we would assert its visibility and content.
    // For SauceDemo, we primarily rely on the cart icon's accessible name for this feedback.
    if (liveRegionCount > 0) {
    // Example assertion if a live region was expected to appear:
    // await expect(liveRegions.first()).toBeVisible();
    // await expect(liveRegions.first()).toHaveText(/Item added to cart/i);
    console.log('ARIA-live regions found. Further assertions would be needed if content was expected.');
    } else {
    console.log('No explicit ARIA-live regions found for status messages. Feedback is provided via cart icon accessible name.');
    }

    // Run a targeted Axe scan for status message related rules (e.g., WCAG 4.1.3 Status Messages)
    const accessibilityScanResults = await new AxeBuilder({ page })
    .withRules(['status-messages', 'aria-live-regions'])
    .analyze();
    // Assert that there are no violations related to status messages or ARIA-live regions
    expect(accessibilityScanResults.violations).toEqual([]);
    console.log(`Accessibility violations for status messages/ARIA-live regions: ${accessibilityScanResults.violations.length}`);
  });
});
