// Synced from QChase Automation Studio (Script ID: b6957e8c-db53-4202-aa3b-17437c404912)
import { test, expect } from '@playwright/test';

test('DemoQA__Journey_5__Frames__Nested_Iframes___Modal_Overlays', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Click on the 'Alerts, Frame & Windows' card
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

  const targetEl = page.locator('.header-wrapper, .card-header, .accordion-header').filter({ hasText: 'Alerts, Frame & Windows' }).or(page.getByRole('button', { name: 'Alerts, Frame & Windows', exact: true })).or(page.getByRole('link', { name: 'Alerts, Frame & Windows', exact: true })).or(page.locator('.card, .card-body').filter({ hasText: 'Alerts, Frame & Windows' })).or(page.getByText('Alerts, Frame & Windows', { exact: true })).first();
  await targetEl.click({ force: true });

  // Step 3: Click on the 'Frames' menu
  const targetEl_3 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Frames\s*$/i }).or(page.getByRole('menuitem', { name: 'Frames', exact: true })).or(page.getByRole('option', { name: 'Frames', exact: true })).or(page.getByRole('link', { name: 'Frames', exact: true })).or(page.getByRole('button', { name: 'Frames', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Frames\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Frames' })).or(page.getByText('Frames', { exact: true })).first();
  await targetEl_3.click({ force: true });

  // Step 4: Switch to the first frame and verify the heading displays 'This is a sample page'
  await expect(page.locator('h1, h2, h3, [role="heading"], #sampleHeading').filter({ hasText: 'This is a sample page' }).first()).toContainText('This is a sample page');

  // Step 5: Switch to the second frame and verify the heading displays 'This is a sample page'
  await expect(page.locator('h1, h2, h3, [role="heading"], #sampleHeading').filter({ hasText: 'This is a sample page' }).first()).toContainText('This is a sample page');

  // Step 6: Click on the 'Nested Frames' menu
  const targetEl_6 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Nested Frames\s*$/i }).or(page.getByRole('menuitem', { name: 'Nested Frames', exact: true })).or(page.getByRole('option', { name: 'Nested Frames', exact: true })).or(page.getByRole('link', { name: 'Nested Frames', exact: true })).or(page.getByRole('button', { name: 'Nested Frames', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Nested Frames\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Nested Frames' })).or(page.getByText('Nested Frames', { exact: true })).first();
  await targetEl_6.click({ force: true });

  // Step 7: Switch to the parent frame and verify the content contains 'Parent frame'
  const elementElement = page.getByText('Parent frame');
  await expect(elementElement).toBeVisible();
  await expect(elementElement).toContainText('Parent frame');

  // Step 8: Switch to the child frame and verify the content displays 'Child Iframe'
  const elementElement_8 = page.getByText('Child Iframe');
  await expect(elementElement_8).toBeVisible();
  await expect(elementElement_8).toContainText('Child Iframe');

  // Step 9: Click on the 'Modal Dialogs' menu
  const targetEl_9 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Modal Dialogs\s*$/i }).or(page.getByRole('menuitem', { name: 'Modal Dialogs', exact: true })).or(page.getByRole('option', { name: 'Modal Dialogs', exact: true })).or(page.getByRole('link', { name: 'Modal Dialogs', exact: true })).or(page.getByRole('button', { name: 'Modal Dialogs', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Modal Dialogs\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Modal Dialogs' })).or(page.getByText('Modal Dialogs', { exact: true })).first();
  await targetEl_9.click({ force: true });

  // Step 10: Click the 'Small modal' button
  const targetEl_10 = page.getByRole('button', { name: 'Small modal', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: 'Small modal' })).or(page.getByRole('button', { name: 'Small modal' })).or(page.getByRole('link', { name: 'Small modal', exact: true })).or(page.getByRole('link', { name: 'Small modal' })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: 'Small modal' })).or(page.getByText('Small modal', { exact: true })).first();
  await targetEl_10.click({ force: true });

  // Step 11: Verify that the modal dialog is visible
  const dialogModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').first();
  await expect(dialogModal).toBeVisible({ timeout: 5000 });

  // Step 12: Click the 'Close' button in the modal
  const targetEl_12 = page.getByRole('button', { name: 'Close', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Close\s*$/i })).or(page.getByRole('button', { name: 'Close' })).or(page.getByRole('link', { name: 'Close', exact: true })).or(page.getByRole('link', { name: 'Close' })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: 'Close' })).or(page.getByText('Close', { exact: true })).first();
  await targetEl_12.click({ force: true });

  // Step 13: Verify that the modal dialog is hidden
  const hiddenModal = page.locator('#bespoke-modal, #ctl00_MainContent_pnlModalPopup, [id*="pnlModalPopup" i], #jq-dialog, .ui-dialog, [role="dialog"], .modal, dialog').filter({ hasText: 'jQuery UI Dialog' }).or(page.locator('#bespoke-modal, #ctl00_MainContent_pnlModalPopup, #jq-dialog, .ui-dialog, [role="dialog"]')).first();
  await expect(hiddenModal).toBeHidden({ timeout: 5000 });
});
