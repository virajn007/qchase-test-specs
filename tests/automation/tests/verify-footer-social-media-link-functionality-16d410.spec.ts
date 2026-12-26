import { test, expect } from '@playwright/test';

test.describe('Verify Footer Social Media Link Functionality', () => {
  test('Verify Footer Social Media Link Functionality', async ({ page }) => {
    // Step 1: Navigate to {TestEnv}.
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Scroll to the bottom of the page to locate the footer area. [page.locator('footer[data-test="footer"]')]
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

    const scrollTarget = page.locator('data-test="footer"');
    await scrollTarget.scrollIntoViewIfNeeded();

    // Step 3: Click the link labeled 'Facebook'. [page.locator('footer').getByRole('link', { name: 'Facebook' })]
    const facebookBtn = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Facebook\s*$/i }).or(page.getByRole('menuitem', { name: 'Facebook', exact: true })).or(page.getByRole('option', { name: 'Facebook', exact: true })).or(page.getByRole('link', { name: 'Facebook', exact: true })).or(page.getByRole('button', { name: 'Facebook', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Facebook\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Facebook' })).or(page.getByText('Facebook', { exact: true })).first();
    await expect(facebookBtn).toBeVisible();
    await facebookBtn.click({ timeout: 10000 }).catch(() => facebookBtn.click({ force: true }));

    // Step 4: Verify that the browser navigates to the expected external Facebook URL.
    // TODO: Implement step — Verify that the browser navigates to the expected external Facebook URL.

    // Step 5: Navigate back to the application. [page.locator('.login_logo')]
    await page.goBack({ waitUntil: 'domcontentloaded' });

    // Step 6: Scroll to the bottom of the page to locate the footer area. [page.locator('footer[data-test="footer"]')]
    const scrollTarget = page.locator('data-test="footer"');
    await scrollTarget.scrollIntoViewIfNeeded();

    // Step 7: Verify the footer remains visible and intact after returning to the page.
    // TODO: Implement step — Verify the footer remains visible and intact after returning to the page.
  });
});
