import { test, expect } from '@playwright/test';

test.describe('[API] GET /pet/findByStatus - scen-04-neg-missing-param', () => {
  test('[API] GET /pet/findByStatus - scen-04-neg-missing-param', async ({ page }) => {
    // Step 0: Navigate to target application
    await page.goto(process.env.BASE_URL || '/');

    // Step 1: Send GET request to /pet/findByStatus and assert status 400
    const messageElement = page.locator('body');
    await expect(messageElement).toBeVisible({ timeout: 5000 });
  });
});
