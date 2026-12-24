// Synced from QChase Automation Studio (Script ID: 94c98d83-d778-4750-a6a1-bb90904de455)
import { test, expect } from '@playwright/test';

test('Scenario_5B__DemoQA_WebTables_Search_Baseline', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to https://demoqa.com/webtables
  await page.goto('https://demoqa.com/webtables', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('.*' + 'webtables', 'i'));

  // Step 2: Type "Cierra" into the search box and press Enter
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

  const searchInput = page.getByPlaceholder('search', { exact: false }).or(page.getByLabel('search', { exact: false })).or(page.locator(`input[id*="search" i], textarea[id*="search" i], input[name*="search" i], textarea[name*="search" i], input[placeholder*="search" i], textarea[placeholder*="search" i], [aria-label*="search" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'search' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
  await expect(searchInput).toBeVisible();
  await searchInput.fill('Cierra');
  await page.waitForTimeout(300);
  await searchInput.press('Enter');

  // Step 3: Verify "Cierra" is visible in the table
  const tableCell = page.locator('table#ctl00_MainContent_gvCustomers, table[id*="gv" i], table, [role="grid"], .gridview, .table').locator('tr, td, th, [role="cell"]').filter({ hasText: 'Cierra' }).or(page.getByRole('cell', { name: 'Cierra' })).or(page.locator('table, [role="grid"]').getByText('Cierra')).first();
  await expect(tableCell).toBeVisible({ timeout: 5000 });
});
