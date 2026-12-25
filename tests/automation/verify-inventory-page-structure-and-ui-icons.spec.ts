// Synced from QChase Automation Studio (Script ID: 47103b20-4564-4adc-99dc-0fd2604ca67d)
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
const TestEnv = {
  URL: BASE_URL,
  USERNAME: process.env.TEST_USERNAME || 'standard_user',
  PASSWORD: process.env.TEST_PASSWORD || 'secret_sauce'
};

test.describe('Sauce Demo Accessibility Test Flow', () => {
  test('Verify accessibility of login and inventory pages', async ({ page }) => {

    await test.step('1. [NAVIGATE] to {TestEnv}', async () => {
      await page.goto(BASE_URL);
    });

    await test.step('2. [TYPE] Type "standard_user" into the username field', async () => {
      const usernameField = page.getByPlaceholder('Username');
      await expect(usernameField).toBeVisible(); // Ensure the username field is visible before typing
      await usernameField.fill('standard_user');
      await expect(usernameField).toHaveValue('standard_user'); // Verify the username field contains the typed value
      await expect(usernameField).toBeEnabled(); // Verify the username field remains enabled
    });

    await test.step('3. [TYPE] Type "secret_sauce" into the password field', async () => {
      const passwordField = page.getByPlaceholder('Password');
      await expect(passwordField).toBeVisible(); // Ensure the password field is visible before typing
      await passwordField.fill('secret_sauce');
      await expect(passwordField).toHaveValue('secret_sauce'); // Verify the password field contains the typed value
      await expect(passwordField).toBeEnabled(); // Verify the password field remains enabled
    });

    await test.step('4. [CLICK] Click on the \'Login\' button', async () => {
      // [AUTH] Conditional Login Wall Guard — handles login wall if active
      const isLoginWallPresent = await page.locator('input[type="password"], [data-test="password"], input[name="password"], #password').first().isVisible().catch(() => false);
      if (isLoginWallPresent) {
        console.log('🔐 [AUTH] Active login wall detected. Performing automated login with TestEnv credentials...');
        const usernameField = page.locator('#user-name, #username, input[type="text"][name*="user" i], input[type="email"], input[name*="user" i], input[placeholder*="user" i], [data-test*="user" i], [data-testid*="user" i]').first();
        const passwordField = page.locator('#password, input[type="password"], [data-test*="pass" i], [data-testid*="pass" i]').first();
        const submitButton = page.locator('#login-button, button[type="submit"], input[type="submit"], button:has-text("Login"), button:has-text("Sign In"), [data-test="login-button"], [data-testid="login-button"]').first();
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
const loginButton = page.getByRole('button', { name: 'Login' });
      await expect(loginButton).toBeVisible(); // Ensure the login button is visible
      await loginButton.click();
      // Assert that the navigation to the inventory page occurred
      await expect(page).toHaveURL(new RegExp(`${BASE_URL}/inventory.html`));
      // Verify the presence of an element on the inventory page, e.g., the product title
      const productTitle = page.getByText('Products');
      await expect(productTitle).toBeVisible();
      // Run an accessibility scan on the inventory page after successful login
      const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
      expect(accessibilityScanResults.violations).toEqual([]); // Assert no accessibility violations on the inventory page
    });

    await test.step('5. [ASSERT:23f74dc1-01e9-43b9-8422-b587511794b7] Verify that the inventory page has correctly implemented ARIA landmarks or HTML5 semantic elements (header, nav, main, footer) to define page regions, addressing the \'Unnamed (Valid: NO)\' finding.', async () => {
      // Run a targeted Axe scan for landmark and region rules on the inventory page
      const accessibilityScanResults = await new AxeBuilder({ page })
        .withRules(['landmark-one-main', 'region', 'html-has-lang'])
        .analyze();
      // Assert that there are no violations related to landmark or region roles
      expect(accessibilityScanResults.violations).toEqual([]);

      // Further verify the presence of specific semantic elements
      const headerElement = page.locator('header');
      await expect(headerElement).toBeVisible(); // Check if a header element exists and is visible
      const navElement = page.locator('nav');
      await expect(navElement).toBeVisible(); // Check if a nav element exists and is visible
      const mainElement = page.locator('main');
      await expect(mainElement).toBeVisible(); // Check if a main element exists and is visible
      const footerElement = page.locator('footer');
      await expect(footerElement).toBeVisible(); // Check if a footer element exists and is visible
    });

    await test.step('6. [ASSERT:1ca83120-4057-4ffe-98a1-767f43374fb7] Verify that interactive icon images like \'Open Menu\', \'Close Menu\', and the \'Cart, empty\' link (if represented by an icon) have appropriate alternative text or accessible names.', async () => {
      // Verify the 'Open Menu' button has an accessible name
      const openMenuButton = page.getByRole('button', { name: 'Open Menu' });
      await expect(openMenuButton).toBeVisible(); // Ensure the button is visible
      await expect(openMenuButton).toHaveAccessibleName('Open Menu'); // Assert its accessible name

      // Verify the 'Cart, empty' link has an accessible name
      const shoppingCartLink = page.getByRole('link', { name: /Cart, empty|Shopping Cart/i });
      await expect(shoppingCartLink).toBeVisible(); // Ensure the link is visible
      await expect(shoppingCartLink).toHaveAccessibleName(/Cart, empty|Shopping Cart/i); // Assert its accessible name

      // Trigger the menu to open to check the 'Close Menu' button
      await openMenuButton.click();
      const closeMenuButton = page.getByRole('button', { name: 'Close Menu' });
      await expect(closeMenuButton).toBeVisible(); // Ensure the close menu button is visible after opening the menu
      await expect(closeMenuButton).toHaveAccessibleName('Close Menu'); // Assert its accessible name
      await closeMenuButton.click(); // Close the menu for cleanup
      await expect(closeMenuButton).not.toBeVisible(); // Verify the close menu button is no longer visible

      // Run a targeted Axe scan for image-alt and button/link name rules
      const accessibilityScanResults = await new AxeBuilder({ page })
        .withRules(['image-alt', 'button-name', 'link-name'])
        .analyze();
      expect(accessibilityScanResults.violations).toEqual([]); // Assert no violations for these specific rules
    });
  });
});
