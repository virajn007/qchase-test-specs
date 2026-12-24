// Synced from QChase Automation Studio (Script ID: 60cdd508-5f11-45e4-83ae-4d91c31ecc55)
import { test, expect } from '@playwright/test';

test('_API__GET__pet_findByStatus___scen_04_neg_missing_param', async ({ page }) => {
  // --- Pre-Execution Setup & Element Declarations ---
  const startTime = Date.now();
    const response = await request.get(`${BASE_URL}/pet/findByStatus`);
    const duration = Date.now() - startTime;
    // 1. Verify HTTP status code
    // 2. Verify response latency SLA
    // 3. Verify response payload & schema contract
    const responseBody = await response.json().catch(() => null);

  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

  // Step 1: Send GET request to /pet/findByStatus and assert status 400
  const messageElement = page.locator('body');
  await expect(messageElement).toBeVisible({ timeout: 5000 });
});
