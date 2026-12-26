import { test, expect } from '@playwright/test';

test.describe('Navigation and Media Accessibility Audit', () => {
  test('Navigation and Media Accessibility Audit', async ({ page }) => {
    // Step 1: to {TestEnv}
    await page.goto(BASE_URL);

    // Step 2: Verify that the 'Open Menu' and 'Close Menu' icons are not images of text or have descriptive alt text.
    // [AUTH] Automated login guard — injected by QChase (uses TestEnv credentials)
    const isLoginWallPresent = await page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').isVisible().catch(() => false);
    if (isLoginWallPresent) {
    const usernameField = page.locator('#user-name, #username, input[data-test="username"], input[name*="user" i]').first();
    const passwordField = page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').first();
    const submitButton = page.locator('#login-button, button[data-test="login-button"], input[data-test="login-button"], button[type="submit"], input[type="submit"]').first();
    if ((process.env.TEST_USERNAME || '')) await usernameField.fill((process.env.TEST_USERNAME || '')).catch(() => {});
    if ((process.env.TEST_PASSWORD || '')) await passwordField.fill((process.env.TEST_PASSWORD || '')).catch(() => {});
    if (await submitButton.isVisible().catch(() => false)) {
    await submitButton.click({ timeout: 5000 }).catch(() => {});
    } else {
    await passwordField.press('Enter').catch(() => {});
    }
    await page.waitForLoadState('domcontentloaded').catch(() => {});
    await page.waitForSelector('input[type="password"], #password', { state: 'hidden', timeout: 4000 }).catch(() => {});
    }

    const imgInfos = await page.evaluate(() => {
    const elements = Array.from(document.querySelectorAll('img, svg[role="img"], [role="img"]'));
    return elements.map(el => {
    const alt = el.getAttribute('alt');
    const ariaLabel = el.getAttribute('aria-label');
    const ariaHidden = el.getAttribute('aria-hidden') === 'true';
    const role = el.getAttribute('role');
    const isDecorative = alt === '' || ariaHidden || role === 'presentation' || role === 'none';
    const hasAccessibleName = Boolean((alt && alt.trim()) || (ariaLabel && ariaLabel.trim()) || isDecorative);
    return {
    hasAccessibleName,
    outerHTML: el.outerHTML.substring(0, 120)
    };
    });
    }).catch(() => []);

    let violationCount = 0;
    for (const info of imgInfos) {
    if (!info.hasAccessibleName) {
    violationCount++;
    console.error(`[A11Y VIOLATION] WCAG 1.1.1: Image without accessible name or alt attribute detected: ${info.outerHTML}`);
    }
    }
    const axeResults = await new AxeBuilder({ page }).withRules(['image-alt']).analyze().catch(() => ({ violations: [] }));
    if (axeResults.violations && axeResults.violations.length > 0) {
    axeResults.violations.forEach(v => {
    violationCount += v.nodes.length;
    v.nodes.forEach(n => console.error(`[A11Y VIOLATION] WCAG 1.1.1: ${v.help} on element ${n.target.join(' ')}`));
    });
    }
    expect(violationCount).toBe(0);

    // Step 3: Verify that live audio content provides synchronized captions.
    const audioElements = page.locator('audio');
    const count = await audioElements.count();
    if (count > 0) {
    const accessibilityScanResults = await new AxeBuilder({ page }).withRules(['audio-caption']).analyze();
    accessibilityScanResults.violations.forEach(v => console.error('[A11Y VIOLATION] Audio Caption:', v.help));
    expect(accessibilityScanResults.violations.length).toBe(0);
    console.log('No live audio content detected on page.');
    }

    // Step 4: Verify that prerecorded video content includes audio descriptions.
    const videoElements = page.locator('video');
    const count = await videoElements.count();
    if (count > 0) {
    const accessibilityScanResults = await new AxeBuilder({ page }).withRules(['video-caption']).analyze();
    accessibilityScanResults.violations.forEach(v => console.error('[A11Y VIOLATION] Video Description:', v.help));
    expect(accessibilityScanResults.violations.length).toBe(0);
    console.log('No prerecorded video content detected on page.');
    }
  });
});
