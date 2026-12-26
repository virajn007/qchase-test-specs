import { test, expect } from '@playwright/test';

test.describe('Journey 2: Web Tables Record Lifecycle & Search', () => {
  test('Journey 2: Web Tables Record Lifecycle & Search', async ({ page }) => {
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
    if ((process.env.TEST_USERNAME || '')) await usernameField.fill((process.env.TEST_USERNAME || '')).catch(() => {});
    if ((process.env.TEST_PASSWORD || '')) await passwordField.fill((process.env.TEST_PASSWORD || '')).catch(() => {});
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

    // Step 3: Click on the 'Web Tables' menu
    const targetEl_3 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Web Tables\s*$/i }).or(page.getByRole('menuitem', { name: 'Web Tables', exact: true })).or(page.getByRole('option', { name: 'Web Tables', exact: true })).or(page.getByRole('link', { name: 'Web Tables', exact: true })).or(page.getByRole('button', { name: 'Web Tables', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Web Tables\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Web Tables' })).or(page.getByText('Web Tables', { exact: true })).first();
    await expect(targetEl_3).toBeVisible();
    await targetEl_3.click({ timeout: 10000 }).catch(() => targetEl_3.click({ force: true }));

    // Step 4: Click the 'Add' button
    const targetEl_4 = page.getByRole('button', { name: 'Add', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Add\s*$/i })).or(page.getByRole('link', { name: 'Add', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Add\s*$/i })).or(page.getByText('Add', { exact: true })).first();
    await expect(targetEl_4).toBeVisible();
    await targetEl_4.click({ force: true });

    // Step 5: Type 'Ada' into the 'First Name' field
    const FirstNameInput = page.getByPlaceholder('First Name', { exact: false }).or(page.getByLabel('First Name', { exact: false })).or(page.locator(`input[id*="FirstName" i], textarea[id*="FirstName" i], input[name*="FirstName" i], textarea[name*="FirstName" i], input[placeholder*="First Name" i], textarea[placeholder*="First Name" i], [aria-label*="First Name" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'First Name' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(FirstNameInput).toBeVisible();
    await FirstNameInput.fill('Ada');

    // Step 6: Type 'Lovelace' into the 'Last Name' field
    const LastNameInput = page.getByPlaceholder('Last Name', { exact: false }).or(page.getByLabel('Last Name', { exact: false })).or(page.locator(`input[id*="LastName" i], textarea[id*="LastName" i], input[name*="LastName" i], textarea[name*="LastName" i], input[placeholder*="Last Name" i], textarea[placeholder*="Last Name" i], [aria-label*="Last Name" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Last Name' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(LastNameInput).toBeVisible();
    await LastNameInput.fill('Lovelace');

    // Step 7: Type 'ada@qchase.io' into the 'Email' field
    const EmailInput = page.getByPlaceholder('Email', { exact: false }).or(page.getByLabel('Email', { exact: false })).or(page.locator(`input[id*="Email" i], textarea[id*="Email" i], input[name*="Email" i], textarea[name*="Email" i], input[placeholder*="Email" i], textarea[placeholder*="Email" i], [aria-label*="Email" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Email' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(EmailInput).toBeVisible();
    await EmailInput.fill('ada@qchase.io');

    // Step 8: Type '36' into the 'Age' field
    const AgeInput = page.getByPlaceholder('Age', { exact: false }).or(page.getByLabel('Age', { exact: false })).or(page.locator(`input[id*="Age" i], textarea[id*="Age" i], input[name*="Age" i], textarea[name*="Age" i], input[placeholder*="Age" i], textarea[placeholder*="Age" i], [aria-label*="Age" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Age' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(AgeInput).toBeVisible();
    await AgeInput.fill('36');

    // Step 9: Type '125000' into the 'Salary' field
    const SalaryInput = page.getByPlaceholder('Salary', { exact: false }).or(page.getByLabel('Salary', { exact: false })).or(page.locator(`input[id*="Salary" i], textarea[id*="Salary" i], input[name*="Salary" i], textarea[name*="Salary" i], input[placeholder*="Salary" i], textarea[placeholder*="Salary" i], [aria-label*="Salary" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Salary' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(SalaryInput).toBeVisible();
    await SalaryInput.fill('125000');

    // Step 10: Type 'Engineering' into the 'Department' field
    const DepartmentInput = page.getByPlaceholder('Department', { exact: false }).or(page.getByLabel('Department', { exact: false })).or(page.locator(`input[id*="Department" i], textarea[id*="Department" i], input[name*="Department" i], textarea[name*="Department" i], input[placeholder*="Department" i], textarea[placeholder*="Department" i], [aria-label*="Department" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Department' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(DepartmentInput).toBeVisible();
    await DepartmentInput.fill('Engineering');

    // Step 11: Click the 'Submit' button
    const targetEl_11 = page.getByRole('button', { name: 'Submit', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Submit\s*$/i })).or(page.getByRole('link', { name: 'Submit', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Submit\s*$/i })).or(page.getByText('Submit', { exact: true })).first();
    await expect(targetEl_11).toBeVisible();
    await targetEl_11.click({ force: true });

    // Step 12: Type 'ada@qchase.io' into the search box
    const searchInput = page.getByPlaceholder('search', { exact: false }).or(page.getByLabel('search', { exact: false })).or(page.locator(`input[id*="search" i], textarea[id*="search" i], input[name*="search" i], textarea[name*="search" i], input[placeholder*="search" i], textarea[placeholder*="search" i], [aria-label*="search" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'search' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(searchInput).toBeVisible();
    await searchInput.fill('ada@qchase.io');

    // Step 13: Verify that the table contains 'Ada'
    await expect(page.locator('table, [role="grid"], .rt-tbody, .table').first()).toContainText('Ada');

    // Step 14: Verify that the table contains 'Lovelace'
    await expect(page.locator('table, [role="grid"], .rt-tbody, .table').first()).toContainText('Lovelace');

    // Step 15: Click the 'Delete' icon for 'ada@qchase.io'
    const targetEl_15 = page.locator('tr, [role="row"], .rt-tr, [data-slot="table-row"]').filter({ hasText: 'ada@qchase.io' }).locator('span[title="Delete"], [id*="delete-record" i], [title*="Delete" i], [aria-label*="Delete" i], button').or(page.locator('span[title="Delete"], [id*="delete-record" i]')).first();
    await expect(targetEl_15).toBeVisible();
    await targetEl_15.click({ force: true });

    // Step 16: Clear the search box
    const clearTarget = page.locator('#searchBox, #txtSearch, input[type="search"], input[placeholder*="search" i]').first();
    await expect(clearTarget).toBeVisible();
    await clearTarget.fill('');

    // Step 17: Verify that the table does not contain 'ada@qchase.io'
    await expect(page.locator('table, [role="grid"], .rt-tbody, .table').first()).not.toContainText('ada@qchase.io');
  });
});
