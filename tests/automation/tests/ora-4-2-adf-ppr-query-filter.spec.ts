import { test, expect } from '@playwright/test';

test.describe('ORA-4.2: ADF PPR Query Filter', () => {
  test('ORA-4.2: ADF PPR Query Filter', async ({ page }) => {
    // Step 1: Navigate to the test environment.
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Type "Oracle Global" into the Filter by Vendor field.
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

    const vendorField = page.getByLabel('Filter by Vendor');
    await vendorField.fill('Oracle Global');

    // Step 3: Click the Search button.
    const searchInput = page.getByRole('button', { name: 'Search', exact: true });
    await expect(searchInput).toBeVisible();
    await searchInput.click({ force: true });

    // Step 4: Verify that "Found 1 matching purchase order." is visible.
    const elementElement = page.getByText('Found 1 matching purchase order.', { exact: true });
    await expect(elementElement).toBeVisible();
  });
});
