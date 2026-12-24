// Synced from QChase Automation Studio (Script ID: ffceda4a-f78e-4bc6-a5d9-06e5ca4fa7ed)
import { test, expect } from '@playwright/test';

test('SF_2_9__Lightning_Tabset_Activity___Chatter', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click the Chatter tab.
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

  const chatterBtn = page.getByRole('tab', { name: 'Chatter' });
  await expect(chatterBtn).toBeVisible();
  await chatterBtn.click({ force: true });

  // Step 3: Verify that "Deal closed in Stage 4!" is visible.
  const elementElement = page.getByText('Deal closed in Stage 4!', { exact: true });
  await expect(elementElement).toBeVisible();

  // Step 4: Click the Activity tab.
  const activityBtn = page.getByRole('tab', { name: 'Activity' });
  await expect(activityBtn).toBeVisible();
  await activityBtn.click({ force: true });

  // Step 5: Verify that "Upcoming Tasks & Events" is visible.
  const elementElement_5 = page.getByText(/Upcoming Tasks\s*&\s*Events/i);
  await expect(elementElement_5).toBeVisible();
});
