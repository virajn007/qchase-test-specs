import { test, expect } from '@playwright/test';

test.describe('LEG-3.9: jQuery UI Draggable Modal Dialog', () => {
  test('LEG-3.9: jQuery UI Draggable Modal Dialog', async ({ page }) => {
    // Step 1: Navigate to the test environment.
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click the "Open jQuery UI Dialog" button.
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

    const openjQueryUIDialogBtn = page.getByRole('button', { name: 'Open jQuery UI Dialog', exact: true }).or(page.locator('#btnOpenDialog')).first();
    await expect(openjQueryUIDialogBtn).toBeVisible();
    await openjQueryUIDialogBtn.click({ force: true });

    // Step 3: Verify that "Legacy Confirmation Dialog" is visible.
    const modalElement = page.getByText('Legacy Confirmation Dialog', { exact: true });
    await expect(modalElement).toBeVisible();

    // Step 4: Click the "Confirm" button in the dialog.
    const confirmElement = page.getByRole('button', { name: 'Confirm', exact: true });
    await expect(confirmElement).toBeVisible();
    await confirmElement.click({ force: true });

    // Step 5: Verify that "jQuery UI Dialog Confirmed" is visible.
    const modalElement_5 = page.getByText('jQuery UI Dialog Confirmed', { exact: true });
    await expect(modalElement_5).toBeVisible();
  });
});
