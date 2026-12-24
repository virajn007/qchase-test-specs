// Synced from QChase Automation Studio (Script ID: 4a222045-a075-4d0b-a05b-745c86da67c6)
import { test, expect } from '@playwright/test';

test('DYN_1_5__Quick_Create_Side_Drawer', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click the "+ Quick Create" button.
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

  const quickCreateBtn = page.getByRole('button', { name: '+ Quick Create', exact: true });
  await expect(quickCreateBtn).toBeVisible();
  await quickCreateBtn.click({ force: true });

  // Step 3: Type "Sarah Connor" into the Quick Contact Name field.
  const inputElement = page.getByLabel('Contact Name');
  await expect(inputElement).toBeVisible();
  await inputElement.fill('Sarah Connor');
  await expect(inputElement).toHaveValue('Sarah Connor');

  // Step 4: Click the "Save & Close" button.
  const saveCloseBtn = page.getByRole('button', { name: 'Save & Close', exact: true });
  await expect(saveCloseBtn).toBeVisible();
  await saveCloseBtn.click({ force: true });

  // Step 5: Verify that "Contact Sarah Connor Created!" is visible.
  const elementElement = page.getByText('Contact Sarah Connor Created!', { exact: true });
  await expect(elementElement).toBeVisible();
});
