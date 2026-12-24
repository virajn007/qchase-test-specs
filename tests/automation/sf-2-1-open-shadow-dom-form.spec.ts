// Synced from QChase Automation Studio (Script ID: 2772b03d-44ab-42ab-8273-7bed6524bd02)
import { test, expect } from '@playwright/test';

test('SF_2_1__Open_Shadow_DOM_Form', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: Navigate to the test environment.
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Type "Q4 Enterprise Expansion" into the Opportunity Name field.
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

    const opportunityNameElement = page.getByLabel("Opportunity Name");
  await expect(opportunityNameElement).toBeVisible();
  await opportunityNameElement.fill('Q4 Enterprise Expansion');
  await expect(opportunityNameElement).toHaveValue('Q4 Enterprise Expansion');

  // Step 3: Type "500000" into the Annual Revenue field.
  const annualRevenueElement = page.getByLabel("Annual Revenue");
  await expect(annualRevenueElement).toBeVisible();
  await annualRevenueElement.fill('500000');
  await expect(annualRevenueElement).toHaveValue('500000');

  // Step 4: Select "Qualification" from the Stage picklist.
  const selectEl = page.getByLabel("Stage");
  await expect(selectEl).toBeVisible();
  await selectEl.selectOption({ label: "Qualification" }).catch(() => selectEl.selectOption("Qualification"));

  // Step 5: Click the "Save Opportunity" button.
  const saveOpportunityBtn = page.getByRole("button", { name: "Save Opportunity" });
  await expect(saveOpportunityBtn).toBeVisible();
  await saveOpportunityBtn.click({ force: true });

  // Step 6: Verify that "Opportunity Saved Successfully" is visible.
  const elementElement = page.getByText("Opportunity Saved Successfully", { exact: true });
  await expect(elementElement).toBeVisible();
});
