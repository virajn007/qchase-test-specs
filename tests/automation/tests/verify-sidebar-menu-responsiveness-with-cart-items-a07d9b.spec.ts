import { test, expect } from '@playwright/test';

test.describe('Verify Sidebar Menu Responsiveness with Cart Items', () => {
  test('Verify Sidebar Menu Responsiveness with Cart Items', async ({ page }) => {
    // Step 1: Navigate to {TestEnv}.
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click the Add to cart button for the Sauce Labs Backpack. [page.locator('.inventory_item, .product-card, [class*="item" i], [class*="card" i], tr, li').filter({ hasText: 'Sauce Labs Backpack' }).locator('[data-test^="add-to-cart"], button:has-text("Add to cart")').first()]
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

    const addToCartBtn = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*\.inventory_item, \.product-card, \[class\*=\s*$/i }).or(page.getByRole('menuitem', { name: '.inventory_item, .product-card, [class*=', exact: true })).or(page.getByRole('option', { name: '.inventory_item, .product-card, [class*=', exact: true })).or(page.getByRole('link', { name: '.inventory_item, .product-card, [class*=', exact: true })).or(page.getByRole('button', { name: '.inventory_item, .product-card, [class*=', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*\.inventory_item, \.product-card, \[class\*=\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: '.inventory_item, .product-card, [class*=' })).or(page.getByText('.inventory_item, .product-card, [class*=', { exact: true })).first();
    await expect(addToCartBtn).toBeVisible();
    await addToCartBtn.click({ timeout: 10000 }).catch(() => addToCartBtn.click({ force: true }));

    // Step 3: Click the Add to cart button for the Sauce Labs Bike Light. [page.getByRole('button', { name: /add to cart/i }).nth(0)]
    const addToCartBtn = page.locator('.inventory_item, .product-card, .card, [class*="product" i], [class*="item" i], [class*="card" i], li, tr').filter({ hasText: 'Sauce Labs Bike Light' }).locator('button, [role="button"], input[type="button"], input[type="submit"], a').filter({ hasText: /^\s*button\s*$/i }).first();
    await expect(addToCartBtn).toBeVisible();
    await addToCartBtn.click({ force: true });

    // Step 4: Click the Open Menu button to expand the sidebar. [page.getByRole('button', { name: /open menu/i })]
    const buttonBtn = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*button\s*$/i }).or(page.getByRole('menuitem', { name: 'button', exact: true })).or(page.getByRole('option', { name: 'button', exact: true })).or(page.getByRole('link', { name: 'button', exact: true })).or(page.getByRole('button', { name: 'button', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*button\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'button' })).or(page.getByText('button', { exact: true })).first();
    await expect(buttonBtn).toBeVisible();
    await buttonBtn.click({ timeout: 10000 }).catch(() => buttonBtn.click({ force: true }));

    // Step 5: Verify the About link is visible in the sidebar. [page.locator('.bm-menu-wrap, [data-testid*="sidebar" i], aside, .sidebar, .drawer, [role="navigation"]').first()]
    const elementElement = page.getByText('.bm-menu-wrap, [data-testid*=', { exact: false });
    await expect(elementElement).toBeVisible();

    // Step 6: Verify the Dynamic Catalog link is visible in the sidebar. [page.locator('.bm-menu-wrap, [data-testid*="sidebar" i], aside, .sidebar, .drawer, [role="navigation"]').first()]
    const elementElement = page.getByText('.bm-menu-wrap, [data-testid*=', { exact: false });
    await expect(elementElement).toBeVisible();

    // Step 7: Click the Close Menu button to collapse the sidebar. [page.getByRole('button', { name: /close menu/i })]
    const buttonBtn = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*button\s*$/i }).or(page.getByRole('menuitem', { name: 'button', exact: true })).or(page.getByRole('option', { name: 'button', exact: true })).or(page.getByRole('link', { name: 'button', exact: true })).or(page.getByRole('button', { name: 'button', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*button\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'button' })).or(page.getByText('button', { exact: true })).first();
    await expect(buttonBtn).toBeVisible();
    await buttonBtn.click({ timeout: 10000 }).catch(() => buttonBtn.click({ force: true }));

    // Step 8: Verify the sidebar menu is no longer visible on the screen. [page.locator('.bm-menu-wrap')]
    const hiddenElementElement = page.getByText('.bm-menu-wrap', { exact: false }).first();
    await expect(hiddenElementElement).toBeHidden();

    // Step 9: Verify the shopping cart link still displays the correct count of two items.
    const cartBadge = page.locator('.cart_item, .cart_list, .inventory_item_name');
    await expect(cartBadge).toBeVisible();
  });
});
