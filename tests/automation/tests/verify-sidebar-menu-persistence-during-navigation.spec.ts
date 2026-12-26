import { test, expect } from '@playwright/test';

test.describe('Verify Sidebar Menu Persistence During Navigation', () => {
  test('Verify Sidebar Menu Persistence During Navigation', async ({ page }) => {
    // Step 1: Navigate to {TestEnv}.
    await page.goto(BASE_URL, { waitUntil: 'load', timeout: 60000 });

    // Step 2: Click the Add to cart button for the Sauce Labs Fleece Jacket. [page.locator('.inventory_item, .product-card, [class*="item" i], [class*="card" i], tr, li').filter({ hasText: 'Sauce Labs Fleece Jacket' }).locator('[data-test^="add-to-cart"], button:has-text("Add to cart")').first()]
    // [AUTH] Automated login guard — injected by QChase (uses TestEnv credentials)
    const _userField = page.locator('#user-name, #username, input[type="text"][name*="user" i], input[type="email"], input[name*="user" i], input[placeholder*="user" i], input[data-test*="user" i], input[data-testid*="user" i]').first();
    let _passField = page.locator('#password, input[type="password"], input[data-test*="pass" i], input[data-testid*="pass" i]').first();
    if (await _userField.isVisible().catch(() => false) || await _passField.isVisible().catch(() => false)) {
    console.log('🔐 [AUTH] Active login wall detected. Performing automated login with TestEnv credentials...');
    const _user = (process.env.TEST_USERNAME || '');
    const _pass = (process.env.TEST_PASSWORD || '');
    if (_user && await _userField.isVisible().catch(() => false)) {
    await _userField.fill(_user);
    if (!await _passField.isVisible().catch(() => false)) {
    const _nextBtn = page.locator('button:has-text("Next"), button:has-text("Continue"), input[value*="Next" i], button[type="submit"], #login-button').first();
    if (await _nextBtn.isVisible().catch(() => false)) await _nextBtn.click().catch(() => {});
    else await _userField.press('Enter').catch(() => {});
    await page.waitForSelector('#password, input[type="password"], input[data-test*="pass" i]', { state: 'visible', timeout: 7000 }).catch(() => {});
    _passField = page.locator('#password, input[type="password"], input[data-test*="pass" i]').first();
    }
    }
    if (_pass && await _passField.isVisible().catch(() => false)) await _passField.fill(_pass);
    const _consentBox = page.locator('input[type="checkbox"][required], input[type="checkbox"][aria-required="true"], input[type="checkbox"][name*="agree" i], input[type="checkbox"][name*="term" i]').first();
    if (await _consentBox.isVisible().catch(() => false) && !await _consentBox.isChecked().catch(() => true)) await _consentBox.check({ force: true }).catch(() => {});
    const _submitBtn = page.locator('#login-button, button[type="submit"], input[type="submit"], [data-test="login-button"], button:has-text("Login"), button:has-text("Sign In"), button:has-text("Log In")').first();
    await _submitBtn.click({ force: true, timeout: 5000 }).catch(() => {});
    await page.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(500);
    }

    await page.locator('.inventory_item, .product-card, [class*="item" i], [class*="card" i], tr, li').filter({ hasText: 'Sauce Labs Fleece Jacket' }).locator('[data-test^="add-to-cart"], button:has-text("Add to cart")').first().click({ force: true });

    // Step 3: Click the Open Menu button to expand the sidebar. [page.getByRole('button', { name: /open menu/i })]
    await page.getByRole('button', { name: /open menu/i }).click({ force: true });

    // Step 4: Click the About link in the sidebar. [page.getByRole('link', { name: /about/i })]
    await page.getByRole('link', { name: /about/i }).click({ force: true });

    // Step 5: Verify the application navigates to the About page.
    await expect(page).toHaveURL(/saucelabs\.com/);

    // Step 6: Verify the sidebar menu is closed after navigation. [page.locator('.bm-menu-wrap')]
    await expect(page.locator('.bm-menu-wrap')).toBeHidden();

    // Step 7: Click the Open Menu button again to ensure it functions correctly on the new page. [page.getByRole('button', { name: /open menu/i })]
    await page.getByRole('button', { name: /open menu/i }).click({ force: true });

    // Step 8: Verify the sidebar menu opens successfully. [page.locator('.bm-item-list')]
    const elementElement = page.getByText('.bm-item-list', { exact: false });
    await expect(elementElement).toBeVisible();

    // Step 9: Click the Close Menu button to verify the cross-close functionality. [page.getByRole('button', { name: /close menu/i })]
    const btnElement = page.getByText('button', { exact: false });
    await expect(btnElement).toBeVisible();
    await btnElement.click({ timeout: 10000 }).catch(() => btnElement.click({ force: true }));
  });
});
