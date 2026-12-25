// Synced from QChase Automation Studio (Script ID: f8e1d8ca-6bc7-45e0-b530-627d11d03925)
import { test, expect } from '@playwright/test';

test('Multi_Fields_Step_By_Step_Test', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to https://demoqa.com/webtables
  await page.goto('https://demoqa.com/webtables', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('.*' + 'webtables', 'i'));

  // Step 2: Click "Add" button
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

  const targetEl = page.getByRole('button', { name: 'Add', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Add\s*$/i })).or(page.getByRole('link', { name: 'Add', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Add\s*$/i })).or(page.getByText('Add', { exact: true })).first();
  await expect(targetEl).toBeVisible();
  await targetEl.click({ force: true });

  // Step 3: Enter Ada into firstname
  const firstnameInput = page.getByPlaceholder('firstname', { exact: false }).or(page.getByLabel('firstname', { exact: false })).or(page.locator(`input[id*="firstname" i], textarea[id*="firstname" i], input[name*="firstname" i], textarea[name*="firstname" i], input[placeholder*="firstname" i], textarea[placeholder*="firstname" i], [aria-label*="firstname" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'firstname' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
  await expect(firstnameInput).toBeVisible();
  await firstnameInput.fill('Ada');

  // Step 4: Enter Lovelace into last name
  const lastnameInput = page.getByPlaceholder('last name', { exact: false }).or(page.getByLabel('last name', { exact: false })).or(page.locator(`input[id*="lastname" i], textarea[id*="lastname" i], input[name*="lastname" i], textarea[name*="lastname" i], input[placeholder*="last name" i], textarea[placeholder*="last name" i], [aria-label*="last name" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'last name' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
  await expect(lastnameInput).toBeVisible();
  await lastnameInput.fill('Lovelace');

  // Step 5: Enter "ada@qchase.io" into Email
  const EmailInput = page.getByPlaceholder('Email', { exact: false }).or(page.getByLabel('Email', { exact: false })).or(page.locator(`input[id*="Email" i], textarea[id*="Email" i], input[name*="Email" i], textarea[name*="Email" i], input[placeholder*="Email" i], textarea[placeholder*="Email" i], [aria-label*="Email" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'Email' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
  await expect(EmailInput).toBeVisible();
  await EmailInput.fill('ada@qchase.io');

  // Step 6: Enter "36" into Age
  const AgeInput = page.getByPlaceholder('Age', { exact: false }).or(page.getByLabel('Age', { exact: false })).or(page.locator(`input[id*="Age" i], textarea[id*="Age" i], input[name*="Age" i], textarea[name*="Age" i], input[placeholder*="Age" i], textarea[placeholder*="Age" i], [aria-label*="Age" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'Age' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
  await expect(AgeInput).toBeVisible();
  await AgeInput.fill('36');

  // Step 7: Enter "125000" into Salary
  const SalaryInput = page.getByPlaceholder('Salary', { exact: false }).or(page.getByLabel('Salary', { exact: false })).or(page.locator(`input[id*="Salary" i], textarea[id*="Salary" i], input[name*="Salary" i], textarea[name*="Salary" i], input[placeholder*="Salary" i], textarea[placeholder*="Salary" i], [aria-label*="Salary" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'Salary' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
  await expect(SalaryInput).toBeVisible();
  await SalaryInput.fill('125000');

  // Step 8: Enter "Engineering" into Department
  const DepartmentInput = page.getByPlaceholder('Department', { exact: false }).or(page.getByLabel('Department', { exact: false })).or(page.locator(`input[id*="Department" i], textarea[id*="Department" i], input[name*="Department" i], textarea[name*="Department" i], input[placeholder*="Department" i], textarea[placeholder*="Department" i], [aria-label*="Department" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'Department' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
  await expect(DepartmentInput).toBeVisible();
  await DepartmentInput.fill('Engineering');

  // Step 9: Click "Submit" button
  const targetEl_9 = page.getByRole('button', { name: 'Submit', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Submit\s*$/i })).or(page.getByRole('link', { name: 'Submit', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Submit\s*$/i })).or(page.getByText('Submit', { exact: true })).first();
  await expect(targetEl_9).toBeVisible();
  await targetEl_9.click({ force: true });

  // Step 10: Verify "Ada" is visible in the table
  const tableCell = page.locator('table#ctl00_MainContent_gvCustomers, table[id*="gv" i], table, [role="grid"], .gridview, .table').locator('tr, td, th, [role="cell"]').filter({ hasText: 'Ada' }).or(page.getByRole('cell', { name: 'Ada' })).or(page.locator('table, [role="grid"]').getByText('Ada')).first();
  await expect(tableCell).toBeVisible({ timeout: 5000 });
});
