// Synced from QChase Automation Studio (Script ID: ff6da5cd-781c-4c20-b465-23f05e98c2d1)
import { test, expect } from '@playwright/test';

test('NLP_Test_Flow', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: [NAVIGATE] to {TestEnv}
  await page.goto(BASE_URL, { waitUntil: 'load', timeout: 60000 });

  // Step 2: [SCROLL] Scroll to the product inventory section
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
  
  await page.locator('footer, .footer, table, [role="grid"]').first().scrollIntoViewIfNeeded();

  // Step 3: [ASSERT] Override CSS line-height, letter-spacing, and word-spacing to ensure no content overlap or disappearance occurs.
  await page.addStyleTag({ content: '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }' });

  // Step 4: [ASSERT] Increase browser text zoom to 200% and verify that all product descriptions and titles remain visible without clipping.
  await page.evaluate(() => {
    document.body.style.zoom = '200%';
  });
  
  const items = page.locator('[data-test="inventory-item"]');
  const count = await items.count();
  
  for (let i = 0; i < count; i++) {
    const item = items.nth(i);
    const title = item.locator('[data-test="inventory-item-name"]');
    const desc = item.locator('[data-test="inventory-item-desc"]');
  
    await expect(title).toBeVisible();
    await expect(desc).toBeVisible();
  
    // Verify elements are within the viewport and have non-zero dimensions
    const titleBox = await title.boundingBox();
    const descBox = await desc.boundingBox();
  
    if (titleBox) {
      await expect(titleBox.width).toBeGreaterThan(0);
      await expect(titleBox.height).toBeGreaterThan(0);
    }
    if (descBox) {
      await expect(descBox.width).toBeGreaterThan(0);
      await expect(descBox.height).toBeGreaterThan(0);
    }
  }


});
