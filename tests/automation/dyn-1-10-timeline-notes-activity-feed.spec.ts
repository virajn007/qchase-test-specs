// Synced from QChase Automation Studio (Script ID: 6fec3436-2b5b-46b6-9808-11a15afb6f77)
import { test, expect } from '@playwright/test';

test('DYN_1_10__Timeline_Notes___Activity_Feed', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Type "Enterprise SLA agreement signed" into the "Enter a note..." field.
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

  const enteranoteInput = page.getByPlaceholder("Enter a note...");
  await expect(enteranoteInput).toBeVisible();
  await enteranoteInput.fill('Enterprise SLA agreement signed');
  await expect(enteranoteInput).toHaveValue('Enterprise SLA agreement signed');

  // Step 3: Click the "Add Note" button.
  const addNoteBtn = page.getByRole("button", { name: "Add Note", exact: true });
  await expect(addNoteBtn).toBeVisible();
  await addNoteBtn.click({ force: true });

  // Step 4: Verify that "Enterprise SLA agreement signed" is visible.
  const elementElement = page.getByText("Enterprise SLA agreement signed", { exact: true });
  await expect(elementElement).toBeVisible();
});
