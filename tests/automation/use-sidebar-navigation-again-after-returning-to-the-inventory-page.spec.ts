// Synced from QChase Automation Studio (Script ID: adbd28f9-b2e4-4d40-85f3-144fed6437c4)
import { test, expect } from '@playwright/test';

const { test, expect } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
const TestEnv = { URL: BASE_URL, USERNAME: process.env.TEST_USERNAME || '', PASSWORD: process.env.TEST_PASSWORD || '' };
let baseOrigin;

test('Explore inventory menu and About destination', async ({ page }) => {
  await test.step('1. Navigate to {TestEnv}.', async () => {
      const landingBody = page.locator('body');
    // Confirms the browser document is available before navigation.
    await expect(landingBody).toBeVisible();
    baseOrigin = new URL(TestEnv.URL).origin;
    await page.goto(BASE_URL);
    });

  await test.step('2. Verify that the inventory page is displayed.', async () => {
      // [AUTH] Conditional Login Wall Guard — handles login wall if active
      const isLoginWallPresent = await page.locator('input[type="password"], [data-test="password"], input[name="password"], #password').first().isVisible().catch(() => false);
      if (isLoginWallPresent) {
        console.log('🔐 [AUTH] Active login wall detected. Performing automated login with TestEnv credentials...');
        const usernameField = page.locator('#user-name, #username, input[type="text"][name*="user" i], input[type="email"], input[name*="user" i], input[placeholder*="user" i], input[data-test*="user" i], input[data-testid*="user" i]').first();
        const passwordField = page.locator('#password, input[type="password"], input[data-test*="pass" i], input[data-testid*="pass" i]').first();
        const submitButton = page.locator('#login-button, button[type="submit"], input[type="submit"], [data-test="login-button"], [data-testid="login-button"], button:has-text("Login"), button:has-text("Sign In"), button:has-text("Log In"), button[data-test*="login" i], input[data-test*="login" i]').first();
        if (TestEnv.USERNAME) await usernameField.fill(TestEnv.USERNAME);
        if (TestEnv.PASSWORD) await passwordField.fill(TestEnv.PASSWORD);
        if (await submitButton.isVisible().catch(() => false)) {
          await submitButton.click({ timeout: 5000 }).catch(() => {});
        } else {
          await passwordField.press('Enter').catch(() => {});
        }
        await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
        await page.waitForTimeout(500);
      }
const pageBody = page.locator('body');
    const usernameInput = page.getByTestId('username');
    const passwordInput = page.getByTestId('password');
    const loginButton = page.getByTestId('login-button');
    const inventoryLabel = page.getByText('Products', { exact: true });
    // Confirms the current page is rendered before checking for the inventory or a login wall.
    await expect(pageBody).toBeVisible();
    if (await usernameInput.isVisible()) {
      // Confirms the login wall is present before using environment-provided credentials.
      await expect(usernameInput).toBeVisible();
      expect(TestEnv.USERNAME, 'TEST_USERNAME must be configured when the login wall is shown').not.toBe('');
      expect(TestEnv.PASSWORD, 'TEST_PASSWORD must be configured when the login wall is shown').not.toBe('');
      await usernameInput.fill(TestEnv.USERNAME);
      await passwordInput.fill(TestEnv.PASSWORD);
      await loginButton.click();
    }
    // Confirms the inventory page is displayed, whether reached directly or after login.
    await expect(inventoryLabel).toBeVisible();
  });

  await test.step('3. Click Open Menu to display the sidebar.', async () => {
    const openMenuButton = page.getByRole('button', { name: /open menu/i });
    // Confirms the menu control is available before interaction.
    await expect(openMenuButton).toBeVisible();
    await openMenuButton.click();
    const aboutLink = page.getByRole('link', { name: /^about$/i });
    // Confirms opening the menu exposes the About destination in the sidebar.
    await expect(aboutLink).toBeVisible();
  });

  await test.step('4. Click About.', async () => {
    const aboutLink = page.getByRole('link', { name: /^about$/i });
    // Confirms the About link is visible before following it.
    await expect(aboutLink).toBeVisible();
    await aboutLink.click();
    const destinationMain = page.getByRole('main');
    // Confirms the destination page's primary content rendered after navigation.
    await expect(destinationMain).toBeVisible();
  });

  await test.step('5. Verify that the About destination is displayed.', async () => {
    const destinationMain = page.getByRole('main');
    // Confirms the destination's primary content remains visible for the final verification.
    await expect(destinationMain).toBeVisible();
    const destinationTitle = page.title();
    // Confirms navigation reached a different origin from the configured application.
    expect(new URL(page.url()).origin).not.toBe(baseOrigin);
    // Confirms the destination has a rendered, non-empty document title.
    await expect(page).not.toHaveTitle('');
    expect(destinationTitle).toBeTruthy();
  });
});
