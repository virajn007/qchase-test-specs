// Synced from QChase Automation Studio (Script ID: 2004460e-a880-4ddb-92bd-5ab8e9a80a8a)
import { test, expect } from '@playwright/test';

test('ORA_4_8__Enterprise_CMS_Drag_and_Drop', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Drag the "Header Banner" element to the "Drop Zone".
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

    const headerBanner = page.getByText("Header Banner", { exact: true });
  const dropZone = page.getByText("Drop Zone", { exact: true });
  await headerBanner.dragTo(dropZone);

  // Step 3: Verify that "Header Banner Placed in Drop Zone" is visible.
  const dragElement = page.getByText("Header Banner Placed in Drop Zone", { exact: true });
  await expect(dragElement).toBeVisible();
  await dragElement.dragTo(page.getByText("Header Banner Placed in Drop Zone", { exact: true }), { force: true });
});
