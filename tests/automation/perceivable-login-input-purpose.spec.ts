// Synced from QChase Automation Studio (Script ID: 7b1dd47a-465f-4e93-9f29-b3413ae59100)
import { test, expect } from '@playwright/test';

const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
const TestEnv = {
  URL: BASE_URL,
};

test.describe('Public login form accessibility', () => {
  test('checks login fields and autocomplete purpose tokens', async ({ page }) => {
    await test.step('1. [NAVIGATE] to {TestEnv}', async () => {
      const navigationTarget = page;
      // Verify the browser page is available before navigation.
      expect(navigationTarget).toBeTruthy();
      await navigationTarget.goto(BASE_URL);
      // Verify navigation reached the site's root path without hardcoding its host.
      await expect(page).toHaveURL(/\/$/);
    });

    await test.step('2. [WAIT] Wait for the public login page and its Username and Password fields to load', async () => {
      const usernameField = page.getByPlaceholder('Username');
      const passwordField = page.getByPlaceholder('Password');
      // Verify both login inputs exist and are visible after the page is ready.
      await expect(usernameField).toBeVisible();
      await expect(passwordField).toBeVisible();
      // Confirm the public login page is ready without submitting credentials.
      await expect(page).toHaveURL(/\/$/);
    });

    await test.step('3. [CLICK] Click the Username field', async () => {
      const usernameField = page.getByPlaceholder('Username');
      // Verify the intended input is visible before interacting with it.
      await expect(usernameField).toBeVisible();
      await usernameField.click();
      // Verify the username input receives focus after the click.
      await expect(usernameField).toBeFocused();
    });

    await test.step('4. [ASSERT:9F29D7A6-DEB2-4968-8FDD-E3CCDB7CD53F] Inspect the login form fields\' programmatic names and autocomplete purpose tokens without submitting the form', async () => {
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
    });

    await test.step('5. [ASSERT:9F29D7A6-DEB2-4968-8FDD-E3CCDB7CD53F] Verify that the purpose of each applicable login input can be programmatically determined, including appropriate autocomplete tokens', async () => {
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
});
