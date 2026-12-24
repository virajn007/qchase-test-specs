// Synced from QChase Automation Studio (Script ID: c0532683-4895-4d46-aa10-238253211a10)
import { test, expect } from '@playwright/test';

test('DemoQA__Journey_4__Browser_Windows__Tabs___Native_Dialogs', async ({ page }) => {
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
  await expect(targetEl).toBeVisible();
  await targetEl.click({ force: true });
  await page.waitForTimeout(400);

  // Step 3: Click on the 'Browser Windows' menu
  const targetEl_3 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Browser Windows\s*$/i }).or(page.getByRole('menuitem', { name: 'Browser Windows', exact: true })).or(page.getByRole('option', { name: 'Browser Windows', exact: true })).or(page.getByRole('link', { name: 'Browser Windows', exact: true })).or(page.getByRole('button', { name: 'Browser Windows', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Browser Windows\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Browser Windows' })).or(page.getByText('Browser Windows', { exact: true })).first();
  await expect(targetEl_3).toBeVisible();
  await targetEl_3.click({ timeout: 10000 }).catch(() => targetEl_3.click({ force: true }));

  // Step 4: Click the 'New Tab' button and switch to the popup tab
  const triggerBtn = page.getByRole('button', { name: 'New Tab', exact: true }).or(page.locator('button, [role="button"], input[type="button"], a').filter({ hasText: 'New Tab' })).first();
  await expect(triggerBtn).toBeVisible();
  const popupResults = await Promise.all([
    page.context().waitForEvent('page'),
    triggerBtn.click({ force: true })
  ]);
  const popupPage = popupResults[0];
  await popupPage.waitForLoadState('domcontentloaded').catch(() => {});
  page = popupPage;

  // Step 5: Verify that the heading in the new tab displays 'This is a sample page'
  await expect(page.locator('h1, h2, h3, [role="heading"], #sampleHeading').filter({ hasText: 'This is a sample page' }).first()).toContainText('This is a sample page');

  // Step 6: Close the popup tab and return to the main page
  const mainPage = page.context().pages()[0];
  if (mainPage && page !== mainPage) {
    await page.close();
    page = mainPage;
  }
  await page.bringToFront().catch(() => {});

  // Step 7: Click on the 'Alerts' menu
  const targetEl_7 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Alerts\s*$/i }).or(page.getByRole('menuitem', { name: 'Alerts', exact: true })).or(page.getByRole('option', { name: 'Alerts', exact: true })).or(page.getByRole('link', { name: 'Alerts', exact: true })).or(page.getByRole('button', { name: 'Alerts', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Alerts\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Alerts' })).or(page.getByText('Alerts', { exact: true })).first();
  await expect(targetEl_7).toBeVisible();
  await targetEl_7.click({ timeout: 10000 }).catch(() => targetEl_7.click({ force: true }));

  // Step 8: Click the 'Click Button to see alert' button and accept the alert
  const dialogBtn = page.getByRole('button', { name: 'Click Button to see alert', exact: true }).or(page.locator('button:not(.navbar-toggler), [role="button"], input[type="button"]').filter({ hasText: 'Click Button to see alert' })).or(page.locator('.row:not(:has(.row)), tr:not(:has(tr)), .form-group:not(:has(.form-group)), fieldset:not(:has(fieldset))').filter({ hasText: 'Click Button to see alert' }).locator('button:not(.navbar-toggler), [role="button"], input[type="button"]').first()).first();
  const dialogHandled = new Promise(resolve => {
    page.once('dialog', async dialog => {
      await dialog.accept().catch(() => {});
      resolve(true);
    });
  });
  await expect(dialogBtn).toBeVisible();
  await dialogBtn.click({ force: true });
  await Promise.race([dialogHandled, page.waitForTimeout(1500)]);

  // Step 9: Click the 'On button click, confirm box will appear' button and dismiss the confirm box
  const dialogBtn_9 = page.getByRole('button', { name: 'On button click, confirm box will appear', exact: true }).or(page.locator('button:not(.navbar-toggler), [role="button"], input[type="button"]').filter({ hasText: 'On button click, confirm box will appear' })).or(page.locator('.row:not(:has(.row)), tr:not(:has(tr)), .form-group:not(:has(.form-group)), fieldset:not(:has(fieldset))').filter({ hasText: 'On button click, confirm box will appear' }).locator('button:not(.navbar-toggler), [role="button"], input[type="button"]').first()).first();
  const dialogHandled_9 = new Promise(resolve => {
    page.once('dialog', async dialog => {
      await dialog.dismiss().catch(() => {});
      resolve(true);
    });
  });
  await expect(dialogBtn_9).toBeVisible();
  await dialogBtn_9.click({ force: true });
  await Promise.race([dialogHandled_9, page.waitForTimeout(1500)]);

  // Step 10: Verify that the confirm result displays 'You selected Cancel'
  await expect(page.locator('#result, #confirmResult, #promptResult, [id*="result" i], .display-result, [class*="result"]').filter({ hasText: 'You selected Cancel' }).first()).toContainText('You selected Cancel');

  // Step 11: Click the 'On button click, prompt box will appear' button and type 'QChase Engine' into the prompt
  const dialogBtn_11 = page.getByRole('button', { name: 'On button click, prompt box will appear', exact: true }).or(page.locator('button:not(.navbar-toggler), [role="button"], input[type="button"]').filter({ hasText: 'On button click, prompt box will appear' })).or(page.locator('.row:not(:has(.row)), tr:not(:has(tr)), .form-group:not(:has(.form-group)), fieldset:not(:has(fieldset))').filter({ hasText: 'On button click, prompt box will appear' }).locator('button:not(.navbar-toggler), [role="button"], input[type="button"]').first()).first();
  const dialogHandled_11 = new Promise(resolve => {
    page.once('dialog', async dialog => {
      await dialog.accept('QChase Engine').catch(() => {});
      resolve(true);
    });
  });
  await expect(dialogBtn_11).toBeVisible();
  await dialogBtn_11.click({ force: true });
  await Promise.race([dialogHandled_11, page.waitForTimeout(1500)]);

  // Step 12: Verify that the prompt result displays 'You entered QChase Engine'
  await expect(page.locator('#result, #confirmResult, #promptResult, [id*="result" i], .display-result, [class*="result"]').filter({ hasText: 'You entered QChase Engine' }).first()).toContainText('You entered QChase Engine');
});
