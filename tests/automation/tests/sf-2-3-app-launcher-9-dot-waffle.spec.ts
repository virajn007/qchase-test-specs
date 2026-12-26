import { test, expect } from '@playwright/test';

test.describe('SF-2.3: App Launcher 9-Dot Waffle', () => {
  test('SF-2.3: App Launcher 9-Dot Waffle', async ({ page }) => {
    // Step 1: Navigate to the test environment.
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click the "App Launcher" button.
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

    const appLauncherBtn = page.getByRole('button', { name: 'App Launcher' });
    await expect(appLauncherBtn).toBeVisible();
    await appLauncherBtn.click({ force: true });

    // Step 3: Type "Sales" into the search apps field.
    const searchInput = page.getByPlaceholder('Search apps...');
    await expect(searchInput).toBeVisible();
    await searchInput.fill('Sales');
    await expect(searchInput).toHaveValue('Sales');

    // Step 4: Click the "Sales Cloud" item.
    const btnElement = page.getByText('Sales Cloud', { exact: true });
    await expect(btnElement).toBeVisible();
    await btnElement.click({ force: true });
  });
});
