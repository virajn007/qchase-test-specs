import { test, expect } from '@playwright/test';

test.describe('Perceivable Login Input Purpose', () => {
  test('Perceivable Login Input Purpose', async ({ page }) => {
    // Step 1: to {TestEnv}
    const navigationTarget = page;
    // Verify the browser page is available before navigation.
    expect(navigationTarget).toBeTruthy();
    await navigationTarget.goto(BASE_URL);
    // Verify navigation reached the site's root path without hardcoding its host.
    await expect(page).toHaveURL(/\/$/);

    // Step 2: Wait for the public login page and its Username and Password fields to load
    const usernameField = page.getByPlaceholder('Username');
    const passwordField = page.getByPlaceholder('Password');
    // Verify both login inputs exist and are visible after the page is ready.
    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    // Confirm the public login page is ready without submitting credentials.
    await expect(page).toHaveURL(/\/$/);

    // Step 3: Click the Username field
    const usernameField = page.getByPlaceholder('Username');
    // Verify the intended input is visible before interacting with it.
    await expect(usernameField).toBeVisible();
    await usernameField.click();
    // Verify the username input receives focus after the click.
    await expect(usernameField).toBeFocused();

    // Step 4: Inspect the login form fields' programmatic names and autocomplete purpose tokens without submitting the form
    const usernameField = page.getByPlaceholder('Username');
    const passwordField = page.getByPlaceholder('Password');
    // Verify both fields are present and visible before auditing their semantics.
    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    // Verify each field exposes a programmatic accessible name.
    await expect(usernameField).toHaveAccessibleName();
    await expect(passwordField).toHaveAccessibleName();
    const usernameAutocomplete = await usernameField.getAttribute('autocomplete');
    const passwordAutocomplete = await passwordField.getAttribute('autocomplete');
    // Verify the inputs declare the expected purposes and are not submitted during this audit.
    expect(usernameAutocomplete).toBe('username');
    expect(passwordAutocomplete).toBe('current-password');
    const auditResults = await new AxeBuilder({ page }).include('form').withRules(['label', 'autocomplete-valid']).analyze();
    // Verify the scoped login-form accessibility scan reports no violations.
    expect(auditResults.violations).toHaveLength(0);

    // Step 5: Verify that the purpose of each applicable login input can be programmatically determined, including appropriate autocomplete tokens
    const loginInputs = page.locator('form input');
    const usernameField = page.getByPlaceholder('Username');
    const passwordField = page.getByPlaceholder('Password');
    // Verify the login form contains exactly the username and password inputs under test.
    await expect(loginInputs).toHaveCount(2);
    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    const usernamePurpose = await usernameField.getAttribute('autocomplete');
    const passwordPurpose = await passwordField.getAttribute('autocomplete');
    // Verify each applicable input has a recognized autocomplete purpose token.
    expect(usernamePurpose).toBe('username');
    expect(passwordPurpose).toBe('current-password');
    const purposeAudit = await new AxeBuilder({ page }).include('form').withRules(['label', 'autocomplete-valid']).analyze();
    // Verify the scoped accessibility scan finds no field-label or autocomplete violations.
    expect(purposeAudit.violations).toHaveLength(0);
  });
});
