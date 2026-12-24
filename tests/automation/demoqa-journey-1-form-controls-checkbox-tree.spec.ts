// Synced from QChase Automation Studio (Script ID: af16b80f-2b7a-4c39-8215-5cdc242752e3)
import { test, expect } from '@playwright/test';

test('DemoQA_Journey_1__Form_Controls___Checkbox_Tree', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click on the 'Elements' card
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

  const targetEl = page.locator('.header-wrapper, .card-header, .accordion-header').filter({ hasText: 'Elements' }).or(page.getByRole('button', { name: 'Elements', exact: true })).or(page.getByRole('link', { name: 'Elements', exact: true })).or(page.locator('.card, .card-body').filter({ hasText: 'Elements' })).or(page.getByText('Elements', { exact: true })).first();
  await expect(targetEl).toBeVisible();
  await targetEl.click({ force: true });
  await page.waitForTimeout(400);

  // Step 3: Click on the 'Text Box' menu
  const targetEl_3 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Text Box\s*$/i }).or(page.getByRole('menuitem', { name: 'Text Box', exact: true })).or(page.getByRole('option', { name: 'Text Box', exact: true })).or(page.getByRole('link', { name: 'Text Box', exact: true })).or(page.getByRole('button', { name: 'Text Box', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Text Box\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Text Box' })).or(page.getByText('Text Box', { exact: true })).first();
  await expect(targetEl_3).toBeVisible();
  await targetEl_3.click({ timeout: 10000 }).catch(() => targetEl_3.click({ force: true }));

  // Step 4: Type 'Alex Vance' into the 'Full Name' field
  const FullNameInput = page.getByPlaceholder('Full Name', { exact: false }).or(page.getByLabel('Full Name', { exact: false })).or(page.locator(`input[id*="FullName" i], textarea[id*="FullName" i], input[name*="FullName" i], textarea[name*="FullName" i], input[placeholder*="Full Name" i], textarea[placeholder*="Full Name" i], [aria-label*="Full Name" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Full Name' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
  await expect(FullNameInput).toBeVisible();
  await FullNameInput.fill('Alex Vance');

  // Step 5: Type 'alex.vance@qchase.io' into the 'Email' field
  const EmailInput = page.getByPlaceholder('Email', { exact: false }).or(page.getByLabel('Email', { exact: false })).or(page.locator(`input[id*="Email" i], textarea[id*="Email" i], input[name*="Email" i], textarea[name*="Email" i], input[placeholder*="Email" i], textarea[placeholder*="Email" i], [aria-label*="Email" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Email' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
  await expect(EmailInput).toBeVisible();
  await EmailInput.fill('alex.vance@qchase.io');

  // Step 6: Type '100 Automation Blvd, Suite 400' into the 'Current Address' field
  const CurrentAddressInput = page.getByPlaceholder('Current Address', { exact: false }).or(page.getByLabel('Current Address', { exact: false })).or(page.locator(`input[id*="CurrentAddress" i], textarea[id*="CurrentAddress" i], input[name*="CurrentAddress" i], textarea[name*="CurrentAddress" i], input[placeholder*="Current Address" i], textarea[placeholder*="Current Address" i], [aria-label*="Current Address" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Current Address' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
  await expect(CurrentAddressInput).toBeVisible();
  await CurrentAddressInput.fill('100 Automation Blvd, Suite 400');

  // Step 7: Type '742 Evergreen Terrace, Springfield' into the 'Permanent Address' field
  const PermanentAddressInput = page.getByPlaceholder('Permanent Address', { exact: false }).or(page.getByLabel('Permanent Address', { exact: false })).or(page.locator(`input[id*="PermanentAddress" i], textarea[id*="PermanentAddress" i], input[name*="PermanentAddress" i], textarea[name*="PermanentAddress" i], input[placeholder*="Permanent Address" i], textarea[placeholder*="Permanent Address" i], [aria-label*="Permanent Address" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Permanent Address' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
  await expect(PermanentAddressInput).toBeVisible();
  await PermanentAddressInput.fill('742 Evergreen Terrace, Springfield');

  // Step 8: Click the 'Submit' button
  const targetEl_8 = page.getByRole('button', { name: 'Submit', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Submit\s*$/i })).or(page.getByRole('link', { name: 'Submit', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Submit\s*$/i })).or(page.getByText('Submit', { exact: true })).first();
  await expect(targetEl_8).toBeVisible();
  await targetEl_8.click({ force: true });

  // Step 9: Verify that the output section is visible
  const elementElement = page.locator('#output, [id*="output" i], .output, [data-testid*="output" i]').first();
  await expect(elementElement).toBeVisible();

  // Step 10: Verify that the output section contains 'Alex Vance'
  await expect(page.locator('#output, [id*="output" i], .output, [data-testid*="output" i]').first()).toContainText('Alex Vance');

  // Step 11: Verify that the output section contains 'alex.vance@qchase.io'
  await expect(page.locator('#output, [id*="output" i], .output, [data-testid*="output" i]').first()).toContainText('alex.vance@qchase.io');

  // Step 12: Click on the 'Radio Button' menu
  const targetEl_12 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Radio Button\s*$/i }).or(page.getByRole('menuitem', { name: 'Radio Button', exact: true })).or(page.getByRole('option', { name: 'Radio Button', exact: true })).or(page.getByRole('link', { name: 'Radio Button', exact: true })).or(page.getByRole('button', { name: 'Radio Button', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Radio Button\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Radio Button' })).or(page.getByText('Radio Button', { exact: true })).first();
  await expect(targetEl_12).toBeVisible();
  await targetEl_12.click({ timeout: 10000 }).catch(() => targetEl_12.click({ force: true }));

  // Step 13: Click the 'Yes' radio option
  const radioOption = page.locator('label').filter({ hasText: 'Yes' }).or(page.getByRole('radio', { name: 'Yes' })).or(page.getByLabel('Yes')).first();
  await expect(radioOption).toBeVisible();
  await radioOption.click({ force: true });

  // Step 14: Verify that the selected radio displays 'Yes'
  await expect(page.locator('p.text-success, span.text-success, [class*="success"], [role="status"]').first()).toContainText('Yes');

  // Step 15: Verify that the 'No' radio option is disabled
  await expect(page.getByRole('tab', { name: 'No' }).or(page.getByRole('radio', { name: 'No' })).or(page.getByRole('checkbox', { name: 'No' })).or(page.locator('label').filter({ hasText: 'No' }).locator('..').locator('input')).or(page.getByLabel('No')).or(page.getByRole('button', { name: 'No' })).first()).toBeDisabled();

  // Step 16: Click on the 'Check Box' menu
  const targetEl_16 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Check Box\s*$/i }).or(page.getByRole('menuitem', { name: 'Check Box', exact: true })).or(page.getByRole('option', { name: 'Check Box', exact: true })).or(page.getByRole('link', { name: 'Check Box', exact: true })).or(page.getByRole('button', { name: 'Check Box', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Check Box\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Check Box' })).or(page.getByText('Check Box', { exact: true })).first();
  await expect(targetEl_16).toBeVisible();
  await targetEl_16.click({ timeout: 10000 }).catch(() => targetEl_16.click({ force: true }));

  // Step 17: Click the 'Home' checkbox
  const checkboxElement = page.locator('label').filter({ hasText: 'Home' }).or(page.getByLabel('Home')).or(page.locator('.rc-tree-treenode, .rct-node').filter({ hasText: 'Home' }).locator('.rc-tree-checkbox, .rct-checkbox')).or(page.locator('input[type="checkbox"], [role="checkbox"]').filter({ hasText: 'Home' })).first();
  await expect(checkboxElement).toBeVisible();
  await checkboxElement.click({ force: true });

  // Step 18: Verify that the result contains 'home'
  await expect(page.locator('#result, #confirmResult, #promptResult, [id*="result" i], .display-result, [class*="result"]').filter({ hasText: 'home' }).first()).toContainText('home');
});
