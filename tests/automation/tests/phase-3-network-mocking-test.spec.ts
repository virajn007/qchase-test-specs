import { test, expect } from '@playwright/test';

test.describe('Phase 3 - Network Mocking Test', () => {
  test('Phase 3 - Network Mocking Test', async ({ page }) => {
    // Step 1: Navigate to https://www.saucedemo.com
    await page.goto('https://www.saucedemo.com', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + 'https://www\.saucedemo\.com' + '(/.*)?$', 'i'));

    // Step 2: Verify the Products heading is visible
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
    await page.waitForLoadState('domcontentloaded').catch(() => {});
    await page.waitForSelector('input[type="password"], #password', { state: 'hidden', timeout: 4000 }).catch(() => {});
    }

    await expect(page.locator('.title[data-test="title"]')).toHaveText('Products');

    // Step 3: Add to Cart
    const addToCartBtn = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    await expect(addToCartBtn).toBeVisible();
    await addToCartBtn.click({ force: true });

    // Step 4: Verify that the visual layout matches baseline 'saucedemo-inventory' while masking .shopping_cart_link, .btn_inventory
    await expect(page).toHaveScreenshot('saucedemo-inventory.png', {
    animations: 'disabled',
    threshold: 0.2,
    maxDiffPixelRatio: 0.0005,
    mask: [page.locator('.shopping_cart_link'), page.locator('.btn_inventory')]
    });
  });
});
