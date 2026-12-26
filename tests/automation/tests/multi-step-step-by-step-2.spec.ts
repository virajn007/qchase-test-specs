import { test, expect } from '@playwright/test';

test.describe('MultiStep - Step by Step 2', () => {
  test('MultiStep - Step by Step 2', async ({ page }) => {
    // Step 1: Navigate to the test environment
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click "Elements" card
    const targetEl = page.locator('.header-wrapper, .card-header, .accordion-header').filter({ hasText: 'Elements' }).or(page.getByRole('button', { name: 'Elements', exact: true })).or(page.getByRole('link', { name: 'Elements', exact: true })).or(page.locator('.card, .card-body').filter({ hasText: 'Elements' })).or(page.getByText('Elements', { exact: true })).first();
    await expect(targetEl).toBeVisible();
    await targetEl.click({ force: true });
    await page.waitForTimeout(400);

    // Step 3: Click "Web Tables" menu item
    const targetEl_3 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Web Tables\s*$/i }).or(page.getByRole('menuitem', { name: 'Web Tables', exact: true })).or(page.getByRole('option', { name: 'Web Tables', exact: true })).or(page.getByRole('link', { name: 'Web Tables', exact: true })).or(page.getByRole('button', { name: 'Web Tables', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Web Tables\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Web Tables' })).or(page.getByText('Web Tables', { exact: true })).first();
    await expect(targetEl_3).toBeVisible();
    await targetEl_3.click({ timeout: 10000 }).catch(() => targetEl_3.click({ force: true }));

    // Step 4: Click "Add" button
    const targetEl_4 = page.getByRole('button', { name: 'Add', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Add\s*$/i })).or(page.getByRole('link', { name: 'Add', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Add\s*$/i })).or(page.getByText('Add', { exact: true })).first();
    await expect(targetEl_4).toBeVisible();
    await targetEl_4.click({ force: true });

    // Step 5: Enter Ada into firstname
    const firstnameInput = page.getByPlaceholder('firstname', { exact: false }).or(page.getByLabel('firstname', { exact: false })).or(page.locator(`input[id*="firstname" i], textarea[id*="firstname" i], input[name*="firstname" i], textarea[name*="firstname" i], input[placeholder*="firstname" i], textarea[placeholder*="firstname" i], [aria-label*="firstname" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'firstname' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(firstnameInput).toBeVisible();
    await firstnameInput.fill('Ada');

    // Step 6: Enter Lovelace into last name
    const lastnameInput = page.getByPlaceholder('last name', { exact: false }).or(page.getByLabel('last name', { exact: false })).or(page.locator(`input[id*="lastname" i], textarea[id*="lastname" i], input[name*="lastname" i], textarea[name*="lastname" i], input[placeholder*="last name" i], textarea[placeholder*="last name" i], [aria-label*="last name" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'last name' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(lastnameInput).toBeVisible();
    await lastnameInput.fill('Lovelace');

    // Step 7: Enter "ada@qchase.io" into Email
    const EmailInput = page.getByPlaceholder('Email', { exact: false }).or(page.getByLabel('Email', { exact: false })).or(page.locator(`input[id*="Email" i], textarea[id*="Email" i], input[name*="Email" i], textarea[name*="Email" i], input[placeholder*="Email" i], textarea[placeholder*="Email" i], [aria-label*="Email" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'Email' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(EmailInput).toBeVisible();
    await EmailInput.fill('ada@qchase.io');

    // Step 8: Enter "36" into Age
    const AgeInput = page.getByPlaceholder('Age', { exact: false }).or(page.getByLabel('Age', { exact: false })).or(page.locator(`input[id*="Age" i], textarea[id*="Age" i], input[name*="Age" i], textarea[name*="Age" i], input[placeholder*="Age" i], textarea[placeholder*="Age" i], [aria-label*="Age" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'Age' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(AgeInput).toBeVisible();
    await AgeInput.fill('36');

    // Step 9: Enter "125000" into Salary
    const SalaryInput = page.getByPlaceholder('Salary', { exact: false }).or(page.getByLabel('Salary', { exact: false })).or(page.locator(`input[id*="Salary" i], textarea[id*="Salary" i], input[name*="Salary" i], textarea[name*="Salary" i], input[placeholder*="Salary" i], textarea[placeholder*="Salary" i], [aria-label*="Salary" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'Salary' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(SalaryInput).toBeVisible();
    await SalaryInput.fill('125000');

    // Step 10: Enter "Engineering" into Department
    const DepartmentInput = page.getByPlaceholder('Department', { exact: false }).or(page.getByLabel('Department', { exact: false })).or(page.locator(`input[id*="Department" i], textarea[id*="Department" i], input[name*="Department" i], textarea[name*="Department" i], input[placeholder*="Department" i], textarea[placeholder*="Department" i], [aria-label*="Department" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'Department' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(DepartmentInput).toBeVisible();
    await DepartmentInput.fill('Engineering');

    // Step 11: Click "Submit" button
    const targetEl_11 = page.getByRole('button', { name: 'Submit', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Submit\s*$/i })).or(page.getByRole('link', { name: 'Submit', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Submit\s*$/i })).or(page.getByText('Submit', { exact: true })).first();
    await expect(targetEl_11).toBeVisible();
    await targetEl_11.click({ force: true });

    // Step 12: Verify "Ada" is visible in the table
    const tableCell = page.locator('table#ctl00_MainContent_gvCustomers, table[id*="gv" i], table, [role="grid"], .gridview, .table').locator('tr, td, th, [role="cell"]').filter({ hasText: 'Ada' }).or(page.getByRole('cell', { name: 'Ada' })).or(page.locator('table, [role="grid"]').getByText('Ada')).first();
    await expect(tableCell).toBeVisible({ timeout: 5000 });
  });
});
