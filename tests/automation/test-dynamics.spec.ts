// Synced from QChase Automation Studio (Script ID: 4f954f99-ef74-4c58-bfbd-d880e25428aa)
import { test, expect } from '@playwright/test';

test('Test_Dynamics', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Type "Contoso Global Ltd" into the Account Name field.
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

  const inputElement = page.getByLabel('Account Name');
  await expect(inputElement).toBeVisible();
  await inputElement.fill('Contoso Global Ltd');
  await expect(inputElement).toHaveValue('Contoso Global Ltd');

  // Step 3: Type "100 Microsoft Way" into the Address 1 Street 1 field.
  const inputElement_3 = page.getByLabel('Address 1: Street 1');
  await expect(inputElement_3).toBeVisible();
  await inputElement_3.fill('100 Microsoft Way');
  await expect(inputElement_3).toHaveValue('100 Microsoft Way');

  // Step 4: Click the Save button.
  const saveBtn = page.getByRole('button', { name: 'Save', exact: true });
  await expect(saveBtn).toBeVisible();
  await saveBtn.click({ force: true });

  // Step 5: Verify that "Account record saved successfully!" is visible.
  const elementElement = page.getByText('Account record saved successfully!', { exact: true });
  await expect(elementElement).toBeVisible();
});
