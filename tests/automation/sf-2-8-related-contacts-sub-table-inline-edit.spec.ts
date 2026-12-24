// Synced from QChase Automation Studio (Script ID: 7799397b-06de-48b8-9ffa-14f13355b7d6)
import { test, expect } from '@playwright/test';

test('SF_2_8__Related_Contacts_Sub_table___Inline_Edit', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click the "New Contact" button in the related contacts card.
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

    const newContactButton = page.getByRole('button', { name: 'New Contact', exact: true });
  await newContactButton.click();

  // Step 3: Verify that "Sarah Connor" is visible.
  const elementElement = page.getByText('Sarah Connor', { exact: true });
  await expect(elementElement).toBeVisible();

  // Step 4: Verify that "Contact Sarah Connor Added to Opportunity" is visible.
  const elementElement_4 = page.getByText('Contact Sarah Connor Added to Opportunity', { exact: true });
  await expect(elementElement_4).toBeVisible();
});
