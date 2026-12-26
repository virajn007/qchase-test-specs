import { test, expect } from '@playwright/test';

test.describe('Verify Footer Copyright and Company Info on Inventory Page', () => {
  test('Verify Footer Copyright and Company Info on Inventory Page', async ({ page }) => {
    // Step 1: Navigate to {TestEnv}.
    // Navigate to the base URL
    await page.goto(BASE_URL);

    // Step 2: Verify that the footer text contains '© 2026 Sauce Labs' on the inventory page.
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
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(500);
    }
    // Locate the footer text element
    const footerText = page.locator('.footer_copy');

    await expect(footerText).toBeVisible(); // Verify the footer element is visible on the page
    // Assert that the footer text contains the expected copyright information
    await expect(footerText).toContainText('© 2026 Sauce Labs'); // Verify specific copyright text is present
    // Optionally, verify the full text for exact match if needed
    await expect(footerText).toHaveText(/© 2026 Sauce Labs\. All Rights Reserved\./); // Verify the full footer text content
  });
});
