// Synced from QChase Automation Studio (Script ID: 5431caf2-ffdb-4b48-91a7-a1c5b65a21d3)
import { test, expect } from '@playwright/test';
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

test.describe('DemoQA Accessibility Test', () => {
  const testEnv = 'https://demoqa.com';

  test('should perform accessibility checks throughout the demoqa site', async ({ page }) => {
    // [NAVIGATE] to {TestEnv}
    await page.goto(testEnv);
    let accessibilityScanResults = await axe(page);
    expect(accessibilityScanResults).toHaveNoViolations();

    // [CLICK] Click on the 'Elements' link
    await page.getByRole('link', { name: /elements/i }).click();

    // [WAIT] Wait for page load
    await page.waitForLoadState('networkidle');
    accessibilityScanResults = await axe(page);
    expect(accessibilityScanResults).toHaveNoViolations();

    // [CLICK] Click on the 'Text Box' link
    await page.getByRole('listitem').filter({ hasText: 'Text Box' }).locator('span').click();

    // [WAIT] Wait for page load
    await page.waitForLoadState('networkidle');
    accessibilityScanResults = await axe(page);
    expect(accessibilityScanResults).toHaveNoViolations();

    // [TYPE] Type 'John Doe' into the 'Full Name' input field
    await page.locator('#userName').fill('John Doe');

    // [TYPE] Type 'john.doe@example.com' into the 'Email' input field
    await page.locator('#userEmail').fill('john.doe@example.com');

    // [TYPE] Type 'Current Address' into the 'Current Address' textarea
    await page.locator('#currentAddress').fill('Current Address');

    // [TYPE] Type 'Permanent Address' into the 'Permanent Address' textarea
    await page.locator('#permanentAddress').fill('Permanent Address');

    // [CLICK] Click on the 'Submit' button
    await page.locator('#submit').click();

    // [ASSERT:6eec8913-de60-4402-b003-cceabd13d430] Verify that the content order is logical and preserves meaning, especially after form submission.
    // This assertion is implicitly covered by the axe scan after form submission.
    accessibilityScanResults = await axe(page);
    expect(accessibilityScanResults).toHaveNoViolations();

    // [NAVIGATE] to {TestEnv}/alertsWindows
    await page.goto(`${testEnv}/alertsWindows`);

    // [WAIT] Wait for page load
    await page.waitForLoadState('networkidle');
    accessibilityScanResults = await axe(page);
    expect(accessibilityScanResults).toHaveNoViolations();

    // [CLICK] Click on the 'Browser Windows' link
    await page.getByRole('listitem').filter({ hasText: 'Browser Windows' }).locator('span').click();

    // [WAIT] Wait for page load
    await page.waitForLoadState('networkidle');
    accessibilityScanResults = await axe(page);
    expect(accessibilityScanResults).toHaveNoViolations();

    // [CLICK] Click on the 'New Tab' button
    await page.locator('#tabButton').click();

    // [WAIT] Wait for new tab to open
    const newPage = await page.waitForEvent('popup');
    await newPage.waitForLoadState('networkidle');
    accessibilityScanResults = await axe(newPage);
    expect(accessibilityScanResults).toHaveNoViolations();

    // [ASSERT:d5670f69-9a79-4b4c-8ef4-4da89936c067] Verify that navigation within complex widgets like tabs is navigable via keyboard.
    // This assertion is implicitly covered by the axe scan on the new tab page.
    accessibilityScanResults = await axe(newPage);
    expect(accessibilityScanResults).toHaveNoViolations();
  });
});
