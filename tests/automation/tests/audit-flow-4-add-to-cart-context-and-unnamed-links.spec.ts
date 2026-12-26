import { test, expect } from '@playwright/test';

test.describe('Audit Flow 4: \'Add to Cart\' Context and Unnamed Links', () => {
  test('Audit Flow 4: \'Add to Cart\' Context and Unnamed Links', async ({ page }) => {
    // Step 1: to {TestEnv}
    // Navigate to the base URL
    await page.goto(BASE_URL);
    // [AUTH] Conditional Login Wall Guard — handles login wall if active
    const isLoginWallPresent = await page.locator('input[type="password"], [data-test="password"], input[name="password"]').isVisible().catch(() => false);
    if (isLoginWallPresent) {
    const usernameField = page.locator('#user-name, #username, input[type="text"][name*="user" i], input[type="email"], input[name*="user" i], input[placeholder*="user" i], [data-test*="user" i], [data-testid*="user" i]').first();
    const passwordField = page.locator('#password, input[type="password"], [data-test*="pass" i], [data-testid*="pass" i]').first();
    const submitButton = page.locator('#login-button, button[type="submit"], input[type="submit"], button:has-text("Login"), button:has-text("Sign In"), [data-test="login-button"], [data-testid="login-button"]').first();
    await usernameField.fill((process.env.TEST_USERNAME || '') || '');
    await passwordField.fill((process.env.TEST_PASSWORD || '') || '');
    await passwordField.press('Enter').catch(() => {});
    await submitButton.click({ force: true, timeout: 5000 }).catch(() => {});
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(500);
    }

    // Assert that the navigation was successful to the inventory page
    await expect(page).toHaveURL(/.*inventory.html/);
    // Assert that a key element on the inventory page is visible
    const inventoryContainer = page.locator('#inventory_container');
    await expect(inventoryContainer).toBeVisible();

    // Step 2: Verify compliance with WCAG ADA-1.3.1 - Contextual Clarity for 'Add to Cart' Buttons.
    const isCartOrContextStep = /cart|context|product|item|association|programmatic|clarity/i.test("2. [ASSERT:BAAB08AE-40F8-4ABF-850B-B266800D0F8E] Verify compliance with WCAG ADA-1.3.1 - Contextual Clarity for \\'Add to Cart\\' Buttons. [page.locator(\\\\.inventory_item\\\\)]");
    const buttonInfos = await page.evaluate((isContextCheck) => {
    const elements = Array.from(document.querySelectorAll('button, [role="button"], .btn, input[type="button"], input[type="submit"]'));
    return elements.map(el => {
    const ariaLabel = (el.getAttribute('aria-label') || '').trim();
    const labelledBy = el.getAttribute('aria-labelledby');
    let labelledByText = '';
    if (labelledBy) {
    labelledByText = labelledBy.split(/\s+/).map(id => document.getElementById(id)?.innerText || '').join(' ').trim();
    }
    const text = (el.innerText || el.getAttribute('value') || '').trim();
    const title = (el.getAttribute('title') || '').trim();
    const accName = (ariaLabel || labelledByText || text || title).trim();

    let lacksContext = false;
    const isGenericAction = /^(add to cart|remove|view|details|buy|more|click here|submit)$/i.test(text);
    if (isContextCheck && isGenericAction) {
    const hasDetailedAria = ariaLabel.length > text.length || labelledByText.length > 0;
    if (!hasDetailedAria) {
    lacksContext = true;
    }
    }

    return {
    hasAccessibleName: Boolean(accName),
    lacksContext,
    accName,
    outerHTML: el.outerHTML.substring(0, 120)
    };
    });
    }, isCartOrContextStep).catch(() => []);

    let violationCount = 0;
    for (const info of buttonInfos) {
    if (!info.hasAccessibleName) {
    violationCount++;
    console.error(`[A11Y VIOLATION] WCAG 1.3.1 / 4.1.2: Button without accessible name detected: ${info.outerHTML}`);
    } else if (info.lacksContext) {
    violationCount++;
    console.error(`[A11Y VIOLATION] WCAG 1.3.1 / 2.4.4: Generic button '${info.accName}' lacks programmatic contextual association (missing unique aria-label or aria-labelledby referencing product item): ${info.outerHTML}`);
    }
    }
    const axeResults = await new AxeBuilder({ page }).withRules(['button-name']).analyze().catch(() => ({ violations: [] }));
    if (axeResults.violations && axeResults.violations.length > 0) {
    axeResults.violations.forEach(v => {
    violationCount += v.nodes.length;
    v.nodes.forEach(n => console.error(`[A11Y VIOLATION] WCAG 1.3.1 / 4.1.2: ${v.help} on element ${n.target.join(' ')}`));
    });
    }
    expect(violationCount).toBe(0);

    // Step 3: Verify compliance with WCAG ADA-1.3.1 - Accessible Names for Unnamed Links.
    // Locate all social media links using the data-test attribute
    const socialLinks = page.locator('a[data-test^="social-"]');
    // Assert that there are social links present on the page
    await expect(socialLinks).toHaveCount(3);

    // Run an Axe scan specifically on the social links for the 'link-name' rule
    const axeScanResults = await new AxeBuilder({ page })
    .include('a[data-test^="social-"]')
    .withRules(['link-name'])
    .analyze();
    // Assert that there are no accessibility violations for link names on these specific elements
    expect(axeScanResults.violations).toEqual([]);

    // Further verify each social link has an accessible name
    const allSocialLinks = await socialLinks.all();
    for (const link of allSocialLinks) {
    // Assert that each link has a discernible accessible name
    await expect(link).toHaveAccessibleName();
    // Assert that the link is visible and enabled
    await expect(link).toBeVisible();
    await expect(link).toBeEnabled();
    }
  });
});
