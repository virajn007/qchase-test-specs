import { test, expect } from '@playwright/test';

test.describe('Multi-Step: Step-by-Step NLP: Untagged Form-Fill Directive ([FILL_FORM])', () => {
  test('Multi-Step: Step-by-Step NLP: Untagged Form-Fill Directive ([FILL_FORM])', async ({ page }) => {
    // Step 1: Navigate to the test environment
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click "Elements" card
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

    await page.getByRole('heading', { name: 'Elements', exact: true }).or(page.getByRole('button', { name: 'Elements', exact: true })).or(page.getByRole('link', { name: 'Elements', exact: true })).or(page.getByText('Elements', { exact: true })).first().click({ force: true });

    // Step 3: Click "Web Tables" menu item
    const webTablesBtn = page.locator('.menu-list a, .menu-list li:not(:has(a)), nav a, aside a, [role="menuitem"], [role="option"], [role="treeitem"], .menu-item').filter({ hasText: /^\s*Web Tables\s*$/i }).or(page.getByRole('menuitem', { name: 'Web Tables', exact: true })).or(page.getByRole('option', { name: 'Web Tables', exact: true })).or(page.getByText('Web Tables', { exact: true })).first();
    await expect(webTablesBtn).toBeVisible();
    await webTablesBtn.click({ timeout: 10000 }).catch(() => webTablesBtn.click({ force: true }));

    // Step 4: Click "Add" button
    const addBtn = page.getByRole('button', { name: 'Add', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Add\s*$/i })).or(page.getByRole('button', { name: 'Add' })).first();
    await expect(addBtn).toBeVisible();
    await addBtn.click({ force: true });

    // Step 5: Fill the Registration Form with valid details
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible();

    const firstName = modal.locator('#firstName');
    await expect(firstName).toBeVisible();
    await firstName.fill((process.env.FIRST_NAME || ''));

    const lastName = modal.locator('#lastName');
    await expect(lastName).toBeVisible();
    await lastName.fill((process.env.LAST_NAME || ''));

    const email = modal.locator('#userEmail');
    await expect(email).toBeVisible();
    await email.fill((process.env.EMAIL || ''));

    const age = modal.locator('#age');
    await expect(age).toBeVisible();
    await age.fill((process.env.AGE || ''));

    const salary = modal.locator('#salary');
    await expect(salary).toBeVisible();
    await salary.fill((process.env.SALARY || ''));

    const department = modal.locator('#department');
    await expect(department).toBeVisible();
    await department.fill((process.env.DEPARTMENT || ''));

    // Step 6: Click "Submit" button
    const submitBtn = page.getByRole('button', { name: 'Submit', exact: true }).or(page.locator('button#submit, button[type="submit"], button:has-text("Submit"), input[type="submit"]')).first();
    await expect(submitBtn).toBeVisible();
    await submitBtn.click({ force: true });
  });
});
