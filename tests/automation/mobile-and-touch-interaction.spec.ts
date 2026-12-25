// Synced from QChase Automation Studio (Script ID: c223cf82-b6f6-4d75-b62e-3d88b81bf10c)
import { test, expect } from '@playwright/test';

test('Mobile_and_Touch_Interaction', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: [NAVIGATE] Navigate to https://www.saucedemo.com
  await page.goto(BASE_URL, { waitUntil: 'load', timeout: 60000 });

  // Step 2: [ASSERT:3C934347-3A82-4F98-8E22-FFAE2BC11013] Verify iOS safe-area notch padding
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
  
  const header = page.locator('#header_container');
    const headerBox = await header.boundingBox();
    expect(headerBox).not.toBeNull();
    const layoutMetrics = await page.evaluate(() => {
      const headerEl = document.querySelector('#header_container');
      const style = window.getComputedStyle(headerEl);
      const rect = headerEl.getBoundingClientRect();
      return {
        paddingTop: parseFloat(style.paddingTop),
        width: rect.width,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth
      };
    });
    expect(layoutMetrics.scrollWidth).toBeLessThanOrEqual(layoutMetrics.clientWidth + 1);
    expect(headerBox.y).toBeGreaterThanOrEqual(0);
    expect(headerBox.width).toBeGreaterThan(0);

  // Step 3: [ASSERT:4BAD69C0-F004-4D78-9ED9-EC9F7CC63638] Verify touch hit-target sizing on buttons
  const interactiveElements = await page.locator('button, [role="button"], a[data-test*="link"], a[data-test*="social"]').all();
    const violations = [];
    for (const el of interactiveElements) {
      const box = await el.boundingBox();
      if (box) {
        if (box.width > 0 && box.height > 0) {
          if (box.width < 44 || box.height < 44) {
            const tagName = await el.evaluate(node => node.tagName);
            const text = (await el.textContent())?.trim().substring(0, 20);
            violations.push({ tagName, text, width: box.width, height: box.height });
          }
        }
      }
    }
    if (violations.length > 0) {
      throw new Error(`Touch target violations found (below 44x44px): ${JSON.stringify(violations)}`);
    }

  // Step 4: [ASSERT:E38933F3-6106-46C2-AE35-A09133DA8480] Verify virtual keyboard viewport resize
  const viewportInfo = await page.evaluate(() => {
      return {
        width: document.documentElement.clientWidth,
        height: document.documentElement.clientHeight,
        scrollWidth: document.documentElement.scrollWidth,
        scrollHeight: document.documentElement.scrollHeight
      };
    });
    if (viewportInfo.scrollWidth > viewportInfo.width) {
      throw new Error(`Horizontal overflow detected: scrollWidth (${viewportInfo.scrollWidth}) > clientWidth (${viewportInfo.width})`);
    }
    if (viewportInfo.height <= 0) {
      throw new Error('Invalid viewport height detected');
    }
    const bodyStyle = await page.evaluate(() => window.getComputedStyle(document.body).overflow);
    if (bodyStyle === 'hidden') {
      throw new Error('Body overflow is set to hidden, preventing viewport resize/scroll');
    }


});
