// Synced from QChase Automation Studio (Script ID: 00219d3d-4965-427a-9c1b-403aee7d8564)
import { test, expect } from '@playwright/test';

test('DYN_1_4__Child_Contacts_Subgrid', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click the "Related Contacts" tab.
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

  const relatedContactsBtn = page.getByRole('tab', { name: 'Related Contacts' });
  await expect(relatedContactsBtn).toBeVisible();
  await relatedContactsBtn.click({ force: true });

  // Step 3: Click the "+ Add Contact" button.
  const addContactBtn = page.getByRole('button', { name: '+ Add Contact' });
  await expect(addContactBtn).toBeVisible();
  await addContactBtn.click({ force: true });

  // Step 4: Verify that "Alice Parker" is visible in the grid.
  const elementElement = page.getByRole('region', { name: 'Contacts Subgrid' }).getByText('Alice Parker', { exact: true }).getByText('Alice Parker', { exact: true });
  await expect(elementElement).toBeVisible();

  // Step 5: Verify that "3 records" is visible.
  const elementElement_5 = page.getByText('3 records', { exact: true });
  await expect(elementElement_5).toBeVisible();
});
