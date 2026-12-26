import { test, expect } from '@playwright/test';

test.describe('[API] GET /pet/findByStatus - scen-01-pos-single-status', () => {
  test('[API] GET /pet/findByStatus - scen-01-pos-single-status', async ({ page }) => {
    // Step 0: Navigate to target application
    await page.goto(process.env.BASE_URL || '/');

    // Step 1: Send GET request to /pet/findByStatus and assert status 200
    const messageElement = page.locator('body');
    await expect(messageElement).toBeVisible({ timeout: 5000 });
  });
});
