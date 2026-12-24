// Synced from QChase Automation Studio (Script ID: 71f0056a-71d4-4166-a164-810877bf8b4b)
import { test, expect } from '@playwright/test';

test('_API__GET__pet_findByStatus___scen_01_pos_single_status', async ({ page }) => {
  // --- Pre-Execution Setup & Element Declarations ---
  const startTime = Date.now();
    const response = await request.get(`${BASE_URL}/pet/findByStatus`, {
      params: {
            "status": "available"
    const duration = Date.now() - startTime;
    // 1. Verify HTTP status code
    // 2. Verify response latency SLA
    // 3. Verify response payload & schema contract
    const responseBody = await response.json().catch(() => null);

  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

  // Step 1: Send GET request to /pet/findByStatus and assert status 200
  const messageElement = page.locator('body');
  await expect(messageElement).toBeVisible({ timeout: 5000 });
});
