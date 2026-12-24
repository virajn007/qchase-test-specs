// Synced from QChase Automation Studio (Script ID: df0e866c-1bf6-419f-9dab-0d460bdb1bfb)
import { test, expect } from '@playwright/test';

test('Verify_Sidebar_Menu_Interaction_with_Empty_Cart', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: [NAVIGATE] Navigate to {TestEnv}.
  await page.goto(BASE_URL, { waitUntil: 'load', timeout: 60000 });

  // Step 2: [CLICK] Click the Open Menu button to expand the sidebar. [page.getByRole('button', { name: 'Open Menu', exact: true })]
  // [AUTH] Automated login guard — injected by QChase (uses TestEnv credentials)
  const isLoginWallPresent = await page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').isVisible().catch(() => false);
  if (isLoginWallPresent) {
    const usernameField = page.locator('#user-name, #username, input[data-test="username"], input[name*="user" i]').first();
    const passwordField = page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').first();
    const submitButton = page.locator('#login-button, button[data-test="login-button"], input[data-test="login-button"], button[type="submit"], input[type="submit"]').first();
    if (TestEnv.USERNAME) await usernameField.fill(TestEnv.USERNAME).catch(() => {});
    if (TestEnv.PASSWORD) await passwordField.fill(TestEnv.PASSWORD).catch(() => {});
    if (await submitButton.isVisible().catch(() => false)) {
      await submitButton.click({ timeout: 5000 }).catch(() => {});
    } else {
      await passwordField.press('Enter').catch(() => {});
    }
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(1000);
  }

    // [AUTH] Automated login guard — injected by QChase (uses TestEnv credentials)
  const _userField = page.locator('#user-name, #username, input[type="text"][name*="user" i], input[type="email"], input[name*="user" i], input[placeholder*="user" i], input[data-test*="user" i], input[data-testid*="user" i]').first();
  let _passField = page.locator('#password, input[type="password"], input[data-test*="pass" i], input[data-testid*="pass" i]').first();
  if (await _userField.isVisible().catch(() => false) || await _passField.isVisible().catch(() => false)) {
    console.log('🔐 [AUTH] Active login wall detected. Performing automated login with TestEnv credentials...');
    const _user = TestEnv.USERNAME;
    const _pass = TestEnv.PASSWORD;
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
  
  await page.getByRole('button', { name: 'Open Menu', exact: true }).click({ force: true });

  // Step 3: [VERIFY_VISIBLE] Verify the sidebar menu is fully expanded. [page.locator('.bm-menu-wrap, [data-testid*="sidebar" i], aside, .sidebar, .drawer, [role="navigation"]').first()]
  await expect(page.locator('.bm-menu-wrap, [data-testid*="sidebar" i], aside, .sidebar, .drawer, [role="navigation"]').first()).toBeVisible();

  // Step 4: [CLICK] Click the Close Menu button to collapse the sidebar. [page.getByRole('button', { name: /close menu/i })]
  await page.getByRole('button', { name: /close menu/i }).click({ force: true });

  // Step 5: [VERIFY_HIDDEN] Verify the sidebar menu is hidden. [page.locator('.bm-menu-wrap, [data-testid*="sidebar" i], aside.sidebar, [role="navigation"][aria-hidden]').first()]
  await expect(page.locator('.bm-menu-wrap, [data-testid*="sidebar" i], aside.sidebar, [role="navigation"][aria-hidden]').first()).toBeHidden();

  // Step 6: [CLICK] Click the Open Menu button again. [page.getByRole('button', { name: /open menu/i })]
  await page.getByRole('button', { name: /open menu/i }).click({ force: true });

  // Step 7: [VERIFY_VISIBLE] Verify the sidebar menu remains responsive and accessible.
  await expect(page.locator('.bm-menu-wrap, [data-testid*="sidebar" i], aside, .sidebar, .drawer, [role="navigation"]').first()).toBeVisible();


});
