import { test, expect } from '@playwright/test';

test.describe('Verify Footer Social Media Link Functionality', () => {
  test('Verify Footer Social Media Link Functionality', async ({ page }) => {
    // Step 1: Navigate to {TestEnv}.
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Scroll to the bottom of the page to locate the footer area. [page.locator('footer[data-test="footer"]')]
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

    await page.locator('footer[data-test="footer"]').scrollIntoViewIfNeeded();

    // Step 3: Click the link labeled 'Facebook'. [page.locator('footer[data-test="footer"]').getByRole('link', { name: 'Facebook' })]
    await page.locator('footer[data-test="footer"]').getByRole('link', { name: 'Facebook' }).click({ force: true });

    // Step 4: Verify that the browser navigates to the expected external Facebook URL.
    await expect(page).toHaveURL(/.*facebook\.com\/saucelabs.*/); await expect(page.getByRole('heading', { name: 'Sauce Labs' }).first()).toBeVisible();

    // Step 5: Navigate back to the application. [page.locator('.login_logo')]
    await page.goBack({ waitUntil: 'domcontentloaded' });

    // Step 6: Scroll to the bottom of the page to locate the footer area. [page.locator('footer[data-test="footer"]')]
    const footer = page.locator('footer[role="contentinfo"], li:has-text("Privacy")').first();
    await footer.scrollIntoViewIfNeeded();

    // Step 7: Verify the footer remains visible and intact after returning to the page.
    await expect(page.locator('footer[role="contentinfo"]')).toBeVisible();
  });
});
