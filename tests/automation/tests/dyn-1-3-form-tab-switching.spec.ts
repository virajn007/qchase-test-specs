import { test, expect } from '@playwright/test';

test.describe('DYN-1.3: Form Tab Switching', () => {
  test('DYN-1.3: Form Tab Switching', async ({ page }) => {
    // Step 1: Navigate to the test environment.
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click the "Details" tab.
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

    const detailsBtn = page.getByRole('tab', { name: 'Details' });
    await expect(detailsBtn).toBeVisible();
    await detailsBtn.click({ force: true });

    // Step 3: Verify that "Audit & Compliance Details" is visible.
    const elementElement = page.getByText('Audit & Compliance Details', { exact: true });
    await expect(elementElement).toBeVisible();

    // Step 4: Click the "Related Contacts" tab.
    const relatedContactsBtn = page.getByRole('tab', { name: 'Related Contacts' });
    await expect(relatedContactsBtn).toBeVisible();
    await relatedContactsBtn.click({ force: true });

    // Step 5: Verify that "Associated Contacts" is visible.
    const elementElement_5 = page.getByRole('heading', { name: /^Associated Contacts/ });
    await expect(elementElement_5).toBeVisible();
  });
});
