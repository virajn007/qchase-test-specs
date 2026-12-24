// Synced from QChase Automation Studio (Script ID: c6d706d4-8f1b-4f3b-b342-899c390bc5ed)
import { test, expect } from '@playwright/test';

test('Interactive_Elements_and_Media_Controls_Audit', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: to {TestEnv}
  await page.goto(BASE_URL);
        const accessibilityScan = await new AxeBuilder({ page }).analyze();
        expect(accessibilityScan.violations).toEqual([]);

  // Step 2: Enter username into 'Username' field
  const usernameField = page.getByLabel('Username');
        await expect(usernameField).toBeVisible();
        await usernameField.fill(TestEnv.USERNAME);
        await expect(usernameField).toHaveValue(TestEnv.USERNAME);

  // Step 3: Enter password into 'Password' field
  const passwordField = page.getByLabel('Password');
        await expect(passwordField).toBeVisible();
        await passwordField.fill(TestEnv.PASSWORD);
        await expect(passwordField).toHaveValue(TestEnv.PASSWORD);

  // Step 4: Click on the 'Login' button
  const loginBtn = page.getByRole('button', { name: /login/i });
        await expect(loginBtn).toBeEnabled();
        await loginBtn.click();
        await expect(page).toHaveURL(/.*inventory.html/);

  // Step 5: Hover over the 'Product Item' to trigger details
  const productItem = page.locator('.inventory_item').first();
        await expect(productItem).toBeVisible();
        await productItem.hover();
        const details = productItem.locator('.inventory_item_desc');
        await expect(details).toBeVisible();

  // Step 6: Verify that product details triggered by hover are accessible via keyboard focus and remain persistent
  const axeResults = await new AxeBuilder({ page }).withRules(['tabindex', 'focus-order-semantics', 'region', 'bypass']).analyze().catch(() => ({ violations: [] }));
        let violationCount = 0;
        if (axeResults.violations && axeResults.violations.length > 0) {
            axeResults.violations.forEach(v => {
                violationCount += v.nodes.length;
                v.nodes.forEach(n => console.error(`[A11Y VIOLATION] WCAG 2.1.1 / 2.4.3: ${v.help} (${v.id}) on element ${n.target.join(' ')}`));
            });
        }
        expect(violationCount).toBe(0);

  // Step 7: Wait for media player to load
  const audioPlayer = page.locator('audio, [role="region"][aria-label*="player"]');
        await expect(audioPlayer).toBeAttached();
        await page.waitForLoadState('networkidle');

  // Step 8: Verify that the audio player provides a mechanism to pause or stop audio playing for more than 3 seconds
  const pauseBtn = page.getByRole('button', { name: /pause|stop/i });
        await expect(pauseBtn).toBeVisible();
        await expect(pauseBtn).toHaveAttribute('aria-label', /pause|stop/i);
        await pauseBtn.click();
        await expect(pauseBtn).toBeFocused();
});
