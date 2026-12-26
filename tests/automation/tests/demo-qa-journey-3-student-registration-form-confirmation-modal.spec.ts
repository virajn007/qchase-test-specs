import { test, expect } from '@playwright/test';

test.describe('DemoQA Journey 3:: Student Registration Form & Confirmation Modal', () => {
  test('DemoQA Journey 3:: Student Registration Form & Confirmation Modal', async ({ page }) => {
    // Step 1: Navigate to the test environment
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click on the 'Forms' card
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

    const targetEl = page.locator('.header-wrapper, .card-header, .accordion-header').filter({ hasText: 'Forms' }).or(page.getByRole('button', { name: 'Forms', exact: true })).or(page.getByRole('link', { name: 'Forms', exact: true })).or(page.locator('.card, .card-body').filter({ hasText: 'Forms' })).or(page.getByText('Forms', { exact: true })).first();
    await expect(targetEl).toBeVisible();
    await targetEl.click({ force: true });
    await page.waitForTimeout(400);

    // Step 3: Click on the 'Practice Form' menu
    const targetEl_3 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Practice Form\s*$/i }).or(page.getByRole('menuitem', { name: 'Practice Form', exact: true })).or(page.getByRole('option', { name: 'Practice Form', exact: true })).or(page.getByRole('link', { name: 'Practice Form', exact: true })).or(page.getByRole('button', { name: 'Practice Form', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Practice Form\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Practice Form' })).or(page.getByText('Practice Form', { exact: true })).first();
    await expect(targetEl_3).toBeVisible();
    await targetEl_3.click({ timeout: 10000 }).catch(() => targetEl_3.click({ force: true }));

    // Step 4: Type 'Margaret' into the 'First Name' field
    const FirstNameInput = page.getByPlaceholder('First Name', { exact: false }).or(page.getByLabel('First Name', { exact: false })).or(page.locator(`input[id*="FirstName" i], textarea[id*="FirstName" i], input[name*="FirstName" i], textarea[name*="FirstName" i], input[placeholder*="First Name" i], textarea[placeholder*="First Name" i], [aria-label*="First Name" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'First Name' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(FirstNameInput).toBeVisible();
    await FirstNameInput.fill('Margaret');

    // Step 5: Type 'Hamilton' into the 'Last Name' field
    const LastNameInput = page.getByPlaceholder('Last Name', { exact: false }).or(page.getByLabel('Last Name', { exact: false })).or(page.locator(`input[id*="LastName" i], textarea[id*="LastName" i], input[name*="LastName" i], textarea[name*="LastName" i], input[placeholder*="Last Name" i], textarea[placeholder*="Last Name" i], [aria-label*="Last Name" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Last Name' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(LastNameInput).toBeVisible();
    await LastNameInput.fill('Hamilton');

    // Step 6: Type 'margaret@apollo.org' into the 'Email' field
    const EmailInput = page.getByPlaceholder('Email', { exact: false }).or(page.getByLabel('Email', { exact: false })).or(page.locator(`input[id*="Email" i], textarea[id*="Email" i], input[name*="Email" i], textarea[name*="Email" i], input[placeholder*="Email" i], textarea[placeholder*="Email" i], [aria-label*="Email" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Email' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(EmailInput).toBeVisible();
    await EmailInput.fill('margaret@apollo.org');

    // Step 7: Click the 'Female' gender radio option
    const radioOption = page.locator('label').filter({ hasText: 'Female' }).or(page.getByRole('radio', { name: 'Female' })).or(page.getByLabel('Female')).first();
    await expect(radioOption).toBeVisible();
    await radioOption.click({ force: true });

    // Step 8: Type '9876543210' into the 'Mobile' field
    const MobileInput = page.getByPlaceholder('Mobile', { exact: false }).or(page.getByLabel('Mobile', { exact: false })).or(page.locator(`input[id*="Mobile" i], textarea[id*="Mobile" i], input[name*="Mobile" i], textarea[name*="Mobile" i], input[placeholder*="Mobile" i], textarea[placeholder*="Mobile" i], [aria-label*="Mobile" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Mobile' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(MobileInput).toBeVisible();
    await MobileInput.fill('9876543210');

    // Step 9: Type 'Maths' into the 'Subjects' field and press Enter
    const SubjectsInput = page.getByPlaceholder('Subjects', { exact: false }).or(page.getByLabel('Subjects', { exact: false })).or(page.locator(`input[id*="Subjects" i], textarea[id*="Subjects" i], input[name*="Subjects" i], textarea[name*="Subjects" i], input[placeholder*="Subjects" i], textarea[placeholder*="Subjects" i], [aria-label*="Subjects" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Subjects' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(SubjectsInput).toBeVisible();
    await SubjectsInput.fill('Maths');
    await page.waitForTimeout(300);
    await SubjectsInput.press('Enter');

    // Step 10: Click the 'Reading' hobby checkbox
    const checkboxElement = page.locator('label').filter({ hasText: 'Reading' }).or(page.getByLabel('Reading')).or(page.locator('.rc-tree-treenode, .rct-node').filter({ hasText: 'Reading' }).locator('.rc-tree-checkbox, .rct-checkbox')).or(page.locator('input[type="checkbox"], [role="checkbox"]').filter({ hasText: 'Reading' })).first();
    await expect(checkboxElement).toBeVisible();
    await checkboxElement.click({ force: true });

    // Step 11: Type 'Apollo Flight Control Center, Houston' into the 'Current Address' field
    const CurrentAddressInput = page.getByPlaceholder('Current Address', { exact: false }).or(page.getByLabel('Current Address', { exact: false })).or(page.locator(`input[id*="CurrentAddress" i], textarea[id*="CurrentAddress" i], input[name*="CurrentAddress" i], textarea[name*="CurrentAddress" i], input[placeholder*="Current Address" i], textarea[placeholder*="Current Address" i], [aria-label*="Current Address" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Current Address' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(CurrentAddressInput).toBeVisible();
    await CurrentAddressInput.fill('Apollo Flight Control Center, Houston');

    // Step 12: Click the 'Submit' button
    const targetEl_12 = page.getByRole('button', { name: 'Submit', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Submit\s*$/i })).or(page.getByRole('link', { name: 'Submit', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Submit\s*$/i })).or(page.getByText('Submit', { exact: true })).first();
    await expect(targetEl_12).toBeVisible();
    await targetEl_12.click({ force: true });

    // Step 13: Verify that the confirmation modal is visible
    const dialogModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').first();
    await expect(dialogModal).toBeVisible({ timeout: 5000 });

    // Step 14: Verify that the modal title displays 'Thanks for submitting the form'
    await expect(page.locator('.modal-title, [id*="example-modal-sizes-title" i]').first()).toContainText('Thanks for submitting the form');

    // Step 15: Verify that the confirmation table contains 'Margaret Hamilton'
    await expect(page.locator('table, [role="grid"], .rt-tbody, .table').first()).toContainText('Margaret Hamilton');
  });
});
