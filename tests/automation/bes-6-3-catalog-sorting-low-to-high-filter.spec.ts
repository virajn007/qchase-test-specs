// Synced from QChase Automation Studio (Script ID: 577d53d0-65d7-4fdb-bcec-ab9864d3af68)
import { test, expect } from '@playwright/test';

test('BES_6_3__Catalog_Sorting___Low_to_High_Filter', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Type "standard_user" into the Username field.
  const UsernameInput = page.getByPlaceholder('Username', { exact: false }).or(page.getByLabel('Username', { exact: false })).or(page.locator(`input[id*="Username" i], textarea[id*="Username" i], input[name*="Username" i], textarea[name*="Username" i], input[placeholder*="Username" i], textarea[placeholder*="Username" i], [aria-label*="Username" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Username' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
  await expect(UsernameInput).toBeVisible();
  await UsernameInput.fill(TestEnv.USERNAME);

  // Step 3: Type "secret_sauce" into the Password field.
  const PasswordInput = page.getByPlaceholder('Password', { exact: false }).or(page.getByLabel('Password', { exact: false })).or(page.locator(`input[id*="Password" i], textarea[id*="Password" i], input[name*="Password" i], textarea[name*="Password" i], input[placeholder*="Password" i], textarea[placeholder*="Password" i], [aria-label*="Password" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Password' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
  await expect(PasswordInput).toBeVisible();
  await PasswordInput.fill(TestEnv.PASSWORD);

  // Step 4: Click the Login button.
  const targetEl = page.getByRole('button', { name: 'Login', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Login\s*$/i })).or(page.getByRole('link', { name: 'Login', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Login\s*$/i })).or(page.getByText('Login', { exact: true })).first();
  await expect(targetEl).toBeVisible();
  await targetEl.click({ force: true });

  // Step 5: Select "Price (low to high)" from the product sort dropdown.
  const selectEl = page.getByLabel('product sort').or(page.locator('div, section, .form-group').filter({ hasText: 'product sort' }).last().locator('select, [role="combobox"]')).or(page.locator('div:has-text("product sort") + div').locator('select, [role="combobox"]')).or(page.locator('select[name*="product_sort" i], select[id*="product_sort" i], select[data-test*="product-sort" i], .select2-selection select, lightning-combobox[label="product sort"] select')).or(page.locator('select').filter({ has: page.locator('option', { hasText: /^\s*Price \(low to high\)\s*$/i }) })).first();
  await expect(selectEl).toBeVisible();
  await selectEl.selectOption({ label: 'Price (low to high)' }).catch(async () => {
    await selectEl.selectOption('Price (low to high)').catch(async () => {
      await selectEl.click({ force: true }).catch(() => {});
      await page.getByRole('option', { name: 'Price (low to high)' }).or(page.getByText('Price (low to high)', { exact: true })).first().click({ force: true }).catch(() => {});
    });
  });

  // Step 6: Verify that "Sauce Labs Onesie" is visible.
  const elementElement = page.getByText('Sauce Labs Onesie');
  await expect(elementElement).toBeVisible();
});
