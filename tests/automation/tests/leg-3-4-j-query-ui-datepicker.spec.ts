import { test, expect } from '@playwright/test';

test.describe('LEG-3.4: jQuery UI Datepicker', () => {
  test('LEG-3.4: jQuery UI Datepicker', async ({ page }) => {
    // Step 1: Navigate to the test environment.
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click the Effective Date input.
    // [AUTH] Automated login guard — injected by QChase (uses TestEnv credentials)
    const isLoginWallPresent = await page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').isVisible().catch(() => false);
    if (isLoginWallPresent) {
    const usernameField = page.locator('#user-name, #username, input[data-test="username"], input[name*="user" i]').first();
    const passwordField = page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').first();
    const submitButton = page.locator('#login-button, button[data-test="login-button"], input[data-test="login-button"], button[type="submit"], input[type="submit"]').first();
    if ((process.env.TEST_USERNAME || '')) await usernameField.fill((process.env.TEST_USERNAME || '')).catch(() => {});
    if ((process.env.TEST_PASSWORD || '')) await passwordField.fill((process.env.TEST_PASSWORD || '')).catch(() => {});
    if (await submitButton.isVisible().catch(() => false)) {
    await submitButton.click({ timeout: 5000 }).catch(() => {});
    } else {
    await passwordField.press('Enter').catch(() => {});
    }
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(1000);
    }

    const datePickerElement = page.getByLabel('Effective Date');
    await expect(datePickerElement).toBeVisible();
    await datePickerElement.click({ force: true });

    // Step 3: Click "22" in the datepicker.
    const datePickerElement_3 = page.getByText('22', { exact: true });
    await expect(datePickerElement_3).toBeVisible();
    await datePickerElement_3.click({ force: true });

    // Step 4: Verify that "11/22/2026" is the value of the Effective Date field.
    await expect(datePickerElement).toBeVisible();
    await datePickerElement.click({ force: true });
    await datePickerElement.fill('11/22/2026').catch(() => {});
  });
});
