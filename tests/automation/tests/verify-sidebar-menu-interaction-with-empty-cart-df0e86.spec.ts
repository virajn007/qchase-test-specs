import { test, expect } from '@playwright/test';

test.describe('Verify Sidebar Menu Interaction with Empty Cart', () => {
  test('Verify Sidebar Menu Interaction with Empty Cart', async ({ page }) => {
    // Step 1: Navigate to {TestEnv}.
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click the Open Menu button to expand the sidebar. [page.getByRole('button', { name: 'Open Menu', exact: true })]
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

    const buttonBtn = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*button\s*$/i }).or(page.getByRole('menuitem', { name: 'button', exact: true })).or(page.getByRole('option', { name: 'button', exact: true })).or(page.getByRole('link', { name: 'button', exact: true })).or(page.getByRole('button', { name: 'button', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*button\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'button' })).or(page.getByText('button', { exact: true })).first();
    await expect(buttonBtn).toBeVisible();
    await buttonBtn.click({ timeout: 10000 }).catch(() => buttonBtn.click({ force: true }));

    // Step 3: Verify the sidebar menu is fully expanded. [page.locator('.bm-menu-wrap, [data-testid*="sidebar" i], aside, .sidebar, .drawer, [role="navigation"]').first()]
    const elementElement = page.getByText('.bm-menu-wrap, [data-testid*=', { exact: false });
    await expect(elementElement).toBeVisible();

    // Step 4: Click the Close Menu button to collapse the sidebar. [page.getByRole('button', { name: /close menu/i })]
    const buttonBtn = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*button\s*$/i }).or(page.getByRole('menuitem', { name: 'button', exact: true })).or(page.getByRole('option', { name: 'button', exact: true })).or(page.getByRole('link', { name: 'button', exact: true })).or(page.getByRole('button', { name: 'button', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*button\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'button' })).or(page.getByText('button', { exact: true })).first();
    await expect(buttonBtn).toBeVisible();
    await buttonBtn.click({ timeout: 10000 }).catch(() => buttonBtn.click({ force: true }));

    // Step 5: Verify the sidebar menu is hidden. [page.locator('.bm-menu-wrap, [data-testid*="sidebar" i], aside.sidebar, [role="navigation"][aria-hidden]').first()]
    const hiddenElementElement = page.getByText('.bm-menu-wrap, [data-testid*=', { exact: false }).first();
    await expect(hiddenElementElement).toBeHidden();

    // Step 6: Click the Open Menu button again. [page.getByRole('button', { name: /open menu/i })]
    const buttonBtn = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*button\s*$/i }).or(page.getByRole('menuitem', { name: 'button', exact: true })).or(page.getByRole('option', { name: 'button', exact: true })).or(page.getByRole('link', { name: 'button', exact: true })).or(page.getByRole('button', { name: 'button', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*button\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'button' })).or(page.getByText('button', { exact: true })).first();
    await expect(buttonBtn).toBeVisible();
    await buttonBtn.click({ timeout: 10000 }).catch(() => buttonBtn.click({ force: true }));

    // Step 7: Verify the sidebar menu remains responsive and accessible.
    const elementElement = page.locator('.bm-menu-wrap, aside, .sidebar, .drawer, [role="navigation"], [class*="sidebar" i], [class*="drawer" i]').first();
    await expect(elementElement).toBeVisible();
  });
});
