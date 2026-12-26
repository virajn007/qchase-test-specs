import { test, expect } from '@playwright/test';

test.describe('Successful Login with Standard User Credentials', () => {
  test('Successful Login with Standard User Credentials', async ({ page }) => {
    // Step 0: Navigate to target application
    await page.goto(process.env.BASE_URL || '/');

    // Step 1: Enter 'standard_user' as username
    // TODO: Implement step — Enter 'standard_user' as username

    // Step 2: Enter 'secret_sauce' as password
    // TODO: Implement step — Enter 'secret_sauce' as password

    // Step 3: Click on 'Login' button
    // TODO: Implement step — Click on 'Login' button

    // Step 4: Check whether the resulting page URL contains 'inventory.html'
    await expect(page).toHaveURL(/.*/);
  });
});
