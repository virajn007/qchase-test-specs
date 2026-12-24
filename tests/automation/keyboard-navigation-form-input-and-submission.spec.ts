// Synced from QChase Automation Studio (Script ID: 9fb57cfd-8049-430e-90f5-19773be843b0)
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility Audit for DemoQA Forms', () => {
  const testEnvUrl = 'https://demoqa.com';

  test('should be accessible after filling out the form', async ({ page }) => {
    // Navigate to the test environment
    await page.goto(testEnvUrl);

    // Click on the 'Forms' link
    await page.getByRole('link', { name: /forms/i }).click();

    // Wait for page load (adjust selector if needed for more specific loading indicator)
    await page.waitForLoadState('domcontentloaded');

    // Type into input fields
    await page.locator('#firstName').type('Test User');
    await page.locator('#lastName').type('Test Last Name');
    await page.locator('#userEmail').type('test@example.com');
    await page.locator('#age').type('25');

    // Scroll down to the 'Submit' button
    await page.locator('#submit').scrollIntoViewIfNeeded();

    // Click on the 'Submit' button
    await page.locator('#submit').click();

    // Accessibility Audit after form submission
    const axe = new AxeBuilder({ page }).exclude('iframe');
    const accessibilityScanResults = await axe.analyze();

    // Assert that there are no accessibility violations
    expect(accessibilityScanResults.violations).toEqual([]);

    // Specific checks for keyboard navigation, enter key submission, and accessible error messages (if any appear after submission)
    // Since no specific error messages are expected in this happy path, we focus on the general accessibility of the form elements and the submission process.
    // For keyboard navigation, we can check focusability of elements.
    const firstNameInput = page.locator('#firstName');
    await expect(firstNameInput).toBeFocused(); // Initial focus check

    // Simulate tab navigation to check focus order and accessibility
    await page.keyboard.press('Tab'); // Move to Last Name
    await expect(page.locator('#lastName')).toBeFocused();
    await page.keyboard.press('Tab'); // Move to Email
    await expect(page.locator('#userEmail')).toBeFocused();
    await page.keyboard.press('Tab'); // Move to Age
    await expect(page.locator('#age')).toBeFocused();
    await page.keyboard.press('Tab'); // Move to Submit button
    await expect(page.locator('#submit')).toBeFocused();

    // Simulate submission with Enter key on the submit button (if it were focused and not already clicked)
    // In this scenario, the button is already clicked. If we were testing a scenario where the button is focused, we'd do:
    // await page.keyboard.press('Enter');

    // If there were error messages, we would check their ARIA attributes and visibility.
    // For example, if an error message appeared for 'firstName' with id 'firstName-error':
    // const firstNameError = page.locator('#firstName-error');
    // await expect(firstNameError).toBeVisible();
    // await expect(firstNameError).toHaveAttribute('role', 'alert'); // or similar ARIA role
  });
});
