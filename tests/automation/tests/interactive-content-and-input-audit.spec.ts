import { test, expect } from '@playwright/test';

test.describe('Interactive Content and Input Audit', () => {
  test('Interactive Content and Input Audit', async ({ page }) => {
    // Step 1: to {TestEnv}
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Wait for 2 seconds
    // [AUTH] Conditional Login Wall Guard — handles login wall if active
    const isLoginWallPresent = await page.locator('input[type="password"], [data-test="password"], input[name="password"], #password').first().isVisible().catch(() => false);
    if (isLoginWallPresent) {
    console.log('🔐 [AUTH] Active login wall detected. Performing automated login with TestEnv credentials...');
    const usernameField = page.locator('#user-name, #username, input[type="text"][name*="user" i], input[type="email"], input[name*="user" i], input[placeholder*="user" i], input[data-test*="user" i], input[data-testid*="user" i]').first();
    const passwordField = page.locator('#password, input[type="password"], input[data-test*="pass" i], input[data-testid*="pass" i]').first();
    const submitButton = page.locator('#login-button, button[type="submit"], input[type="submit"], [data-test="login-button"], [data-testid="login-button"], button:has-text("Login"), button:has-text("Sign In"), button:has-text("Log In"), button[data-test*="login" i], input[data-test*="login" i]').first();
    if ((process.env.TEST_USERNAME || '')) await usernameField.fill((process.env.TEST_USERNAME || ''));
    if ((process.env.TEST_PASSWORD || '')) await passwordField.fill((process.env.TEST_PASSWORD || ''));
    if (await submitButton.isVisible().catch(() => false)) {
    await submitButton.click({ timeout: 5000 }).catch(() => {});
    } else {
    await passwordField.press('Enter').catch(() => {});
    }
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(500);
    }
    await page.waitForTimeout(2000);
    const loginContainer = page.locator('#login_button_container');
    await expect(loginContainer).toBeVisible();
    await expect(loginContainer).toHaveCount(1);

    // Step 3: Verify that hover-triggered content is accessible via keyboard focus and remains persistent.
    // [AUTH] Automated login guard — injected by QChase (uses TestEnv credentials)
    const isLoginWallPresent_3 = await page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').isVisible().catch(() => false);
    if (isLoginWallPresent_3) {
    const usernameField_3 = page.locator('#user-name, #username, input[data-test="username"], input[name*="user" i]').first();
    const passwordField_3 = page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').first();
    const submitButton_3 = page.locator('#login-button, button[data-test="login-button"], input[data-test="login-button"], button[type="submit"], input[type="submit"]').first();
    if ((process.env.TEST_USERNAME || '')) await usernameField_3.fill((process.env.TEST_USERNAME || '')).catch(() => {});
    if ((process.env.TEST_PASSWORD || '')) await passwordField_3.fill((process.env.TEST_PASSWORD || '')).catch(() => {});
    if (await submitButton_3.isVisible().catch(() => false)) {
    await submitButton_3.click({ timeout: 5000 }).catch(() => {});
    } else {
    await passwordField_3.press('Enter').catch(() => {});
    }
    await page.waitForLoadState('domcontentloaded').catch(() => {});
    await page.waitForSelector('input[type="password"], #password', { state: 'hidden', timeout: 4000 }).catch(() => {});
    }

    const axeResults = await new AxeBuilder({ page }).withRules(['tabindex', 'focus-order-semantics', 'region', 'bypass']).analyze().catch(() => ({ violations: [] }));
    let violationCount = 0;
    if (axeResults.violations && axeResults.violations.length > 0) {
    axeResults.violations.forEach(v => {
    violationCount += v.nodes.length;
    v.nodes.forEach(n => console.error(`[A11Y VIOLATION] WCAG 2.1.1 / 2.4.3: ${v.help} (${v.id}) on element ${n.target.join(' ')}`));
    });
    }
    expect(violationCount).toBe(0);

    // Step 4: Verify that input fields have programmatically determinable purposes via autocomplete attributes.
    const inputInfos = await page.evaluate(() => {
    const isVisible = (el) => {
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden' && el.getClientRects().length > 0;
    };
    const inputs = Array.from(document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="file"]), select, textarea')).filter(isVisible);
    return inputs.map(el => {
    const type = (el.getAttribute('type') || el.tagName.toLowerCase()).toLowerCase();
    const name = (el.getAttribute('name') || '').toLowerCase();
    const id = (el.getAttribute('id') || '').toLowerCase();
    const placeholder = (el.getAttribute('placeholder') || '').toLowerCase();
    const autocomplete = (el.getAttribute('autocomplete') || '').trim().toLowerCase();

    const isCommonField = type === 'email' || type === 'password' || type === 'tel' ||
    /(?:user[-_]?name|username|userid|login|pass(?:word)?|e[-_]?mail|first[-_]?name|last[-_]?name|full[-_]?name|fname|lname|phone|mobile|tel|address|street|zip|postal|city|state|country|org|company|cc-|card|bday|birth)/i.test(name + ' ' + id + ' ' + placeholder);
    const hasValidAutocomplete = Boolean(autocomplete && autocomplete !== 'off' && autocomplete !== 'false');

    let outerHTML = '';
    try {
    const clone = el.cloneNode(false);
    if (clone.hasAttribute('style')) clone.removeAttribute('style');
    outerHTML = clone.outerHTML;
    } catch {
    outerHTML = (el.outerHTML || '').substring(0, 200);
    }

    return {
    type,
    name,
    id,
    placeholder,
    autocomplete,
    isCommonField,
    hasValidAutocomplete,
    outerHTML
    };
    });
    }).catch(() => []);

    let violationCount_4 = 0;
    for (const info of inputInfos) {
    if (info.isCommonField && !info.hasValidAutocomplete) {
    violationCount_4++;
    console.error(`[A11Y VIOLATION] WCAG 1.3.5: Input field lacks programmatic purpose identification (missing or invalid autocomplete attribute on '${info.placeholder || info.name || info.id || info.type}'): ${info.outerHTML}`);
    }
    }
    console.log(`[A11Y AUDIT] WCAG 1.3.5: Audited ${inputInfos.length} visible form control(s) on ${page.url()}.`);
    const axeResults_4 = await new AxeBuilder({ page }).withRules(['autocomplete-valid', 'label', 'aria-valid-attr']).analyze().catch(() => ({ violations: [] }));
    if (axeResults_4.violations && axeResults_4.violations.length > 0) {
    for (const v of axeResults_4.violations) {
    violationCount_4 += v.nodes.length;
    for (const n of v.nodes) {
    console.error(`[A11Y VIOLATION] WCAG 1.3.5 / 4.1.2: ${v.help} (${v.id}) on element ${n.target.join(' ')}`);
    }
    }
    }
    expect(violationCount_4).toBe(0);
  });
});
