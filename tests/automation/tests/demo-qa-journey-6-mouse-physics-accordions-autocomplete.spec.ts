import { test, expect } from '@playwright/test';

test.describe('DemoQA: Journey 6: Mouse Physics, Accordions & Autocomplete', () => {
  test('DemoQA: Journey 6: Mouse Physics, Accordions & Autocomplete', async ({ page }) => {
    // Step 1: Navigate to the test environment
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click on the 'Elements' card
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
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(1000);
    }

    const targetEl = page.locator('.header-wrapper, .card-header, .accordion-header').filter({ hasText: 'Elements' }).or(page.getByRole('button', { name: 'Elements', exact: true })).or(page.getByRole('link', { name: 'Elements', exact: true })).or(page.locator('.card, .card-body').filter({ hasText: 'Elements' })).or(page.getByText('Elements', { exact: true })).first();
    await expect(targetEl).toBeVisible();
    await targetEl.click({ force: true });
    await page.waitForTimeout(400);

    // Step 3: Click on the 'Buttons' menu
    const targetEl_3 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Buttons\s*$/i }).or(page.getByRole('menuitem', { name: 'Buttons', exact: true })).or(page.getByRole('option', { name: 'Buttons', exact: true })).or(page.getByRole('link', { name: 'Buttons', exact: true })).or(page.getByRole('button', { name: 'Buttons', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Buttons\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Buttons' })).or(page.getByText('Buttons', { exact: true })).first();
    await expect(targetEl_3).toBeVisible();
    await targetEl_3.click({ force: true });

    // Step 4: Double click the 'Double Click Me' button
    const targetEl_4 = page.getByRole('button', { name: 'Double Click Me', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Double Click Me\s*$/i })).or(page.getByRole('link', { name: 'Double Click Me', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Double Click Me\s*$/i })).or(page.getByText('Double Click Me', { exact: true })).first();
    await expect(targetEl_4).toBeVisible();
    await targetEl_4.dblclick({ force: true });

    // Step 5: Right click the 'Right Click Me' button
    const targetEl_5 = page.getByRole('button', { name: 'Right Click Me', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Right Click Me\s*$/i })).or(page.getByRole('link', { name: 'Right Click Me', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Right Click Me\s*$/i })).or(page.getByText('Right Click Me', { exact: true })).first();
    await expect(targetEl_5).toBeVisible();
    await targetEl_5.click({ button: 'right', force: true });

    // Step 6: Click the 'Click Me' button
    const targetEl_6 = page.getByRole('button', { name: 'Click Me', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Click Me\s*$/i })).or(page.getByRole('link', { name: 'Click Me', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Click Me\s*$/i })).or(page.getByText('Click Me', { exact: true })).first();
    await expect(targetEl_6).toBeVisible();
    await targetEl_6.click({ force: true });

    // Step 7: Verify that the double click message displays 'You have done a double click'
    const messageEl = page.locator('#bespoke-status, #ctl00_MainContent_lblStatus, [id*="lblStatus" i], #legacy-out, [role="alert"], [id*="message" i], [class*="output"], [class*="message"], [class*="status"]').filter({ hasText: 'You have done a double click' }).or(page.getByText('You have done a double click', { exact: false })).first();
    await expect(messageEl).toBeVisible({ timeout: 5000 });
    await expect(messageEl).toContainText('You have done a double click');

    // Step 8: Verify that the right click message displays 'You have done a right click'
    const messageEl_8 = page.locator('#bespoke-status, #ctl00_MainContent_lblStatus, [id*="lblStatus" i], #legacy-out, [role="alert"], [id*="message" i], [class*="output"], [class*="message"], [class*="status"]').filter({ hasText: 'You have done a right click' }).or(page.getByText('You have done a right click', { exact: false })).first();
    await expect(messageEl_8).toBeVisible({ timeout: 5000 });
    await expect(messageEl_8).toContainText('You have done a right click');

    // Step 9: Verify that the dynamic click message displays 'You have done a dynamic click'
    const messageEl_9 = page.locator('#bespoke-status, #ctl00_MainContent_lblStatus, [id*="lblStatus" i], #legacy-out, [role="alert"], [id*="message" i], [class*="output"], [class*="message"], [class*="status"]').filter({ hasText: 'You have done a dynamic click' }).or(page.getByText('You have done a dynamic click', { exact: false })).first();
    await expect(messageEl_9).toBeVisible({ timeout: 5000 });
    await expect(messageEl_9).toContainText('You have done a dynamic click');

    // Step 10: Click on the 'Widgets' card
    const targetEl_10 = page.locator('.header-wrapper, .card-header, .accordion-header').filter({ hasText: 'Widgets' }).or(page.getByRole('button', { name: 'Widgets', exact: true })).or(page.getByRole('link', { name: 'Widgets', exact: true })).or(page.locator('.card, .card-body').filter({ hasText: 'Widgets' })).or(page.getByText('Widgets', { exact: true })).first();
    await expect(targetEl_10).toBeVisible();
    await targetEl_10.click({ force: true });
    await page.waitForTimeout(400);

    // Step 11: Click on the 'Accordian' menu
    const targetEl_11 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Accordian\s*$/i }).or(page.getByRole('menuitem', { name: 'Accordian', exact: true })).or(page.getByRole('option', { name: 'Accordian', exact: true })).or(page.getByRole('link', { name: 'Accordian', exact: true })).or(page.getByRole('button', { name: 'Accordian', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Accordian\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Accordian' })).or(page.getByText('Accordian', { exact: true })).first();
    await expect(targetEl_11).toBeVisible();
    await targetEl_11.click({ force: true });

    // Step 12: Click on the 'Where does it come from?' heading
    const targetEl_12 = page.getByRole('button', { name: 'Where does it come from?', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: 'Where does it come from?' })).or(page.getByRole('button', { name: 'Where does it come from?' })).or(page.getByRole('link', { name: 'Where does it come from?', exact: true })).or(page.getByRole('link', { name: 'Where does it come from?' })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: 'Where does it come from?' })).or(page.getByText('Where does it come from?', { exact: true })).first();
    await expect(targetEl_12).toBeVisible();
    await targetEl_12.click({ force: true });
    await page.waitForTimeout(400);

    // Step 13: Verify that the second accordion section is visible
    const accordionSection = page.locator('.accordion-item .accordion-collapse:not(.element-list), .accordion-item .collapse:not(.element-list), #accordianContainer .collapse, [id*="section"][id*="Content" i]').nth(1);
    await expect(accordionSection).toBeVisible({ timeout: 5000 });

    // Step 14: Click on the 'Auto Complete' menu
    const targetEl_14 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Auto Complete\s*$/i }).or(page.getByRole('menuitem', { name: 'Auto Complete', exact: true })).or(page.getByRole('option', { name: 'Auto Complete', exact: true })).or(page.getByRole('link', { name: 'Auto Complete', exact: true })).or(page.getByRole('button', { name: 'Auto Complete', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Auto Complete\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Auto Complete' })).or(page.getByText('Auto Complete', { exact: true })).first();
    await expect(targetEl_14).toBeVisible();
    await targetEl_14.click({ force: true });

    // Step 15: Type 'Red' into the 'Type multiple color names' field and press Enter
    const TypemultiplecolornamesInput = page.getByPlaceholder('Type multiple color names', { exact: false }).or(page.getByLabel('Type multiple color names', { exact: false })).or(page.locator(`input[id*="Typemultiplecolornames" i], textarea[id*="Typemultiplecolornames" i], input[name*="Typemultiplecolornames" i], textarea[name*="Typemultiplecolornames" i], input[placeholder*="Type multiple color names" i], textarea[placeholder*="Type multiple color names" i], [aria-label*="Type multiple color names" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'Type multiple color names' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(TypemultiplecolornamesInput).toBeVisible();
    await TypemultiplecolornamesInput.fill('Red');
    await page.waitForTimeout(300);
    await TypemultiplecolornamesInput.press('Enter');

    // Step 16: Type 'Blue' into the 'Type multiple color names' field and press Enter
    const TypemultiplecolornamesInput_16 = page.getByPlaceholder('Type multiple color names', { exact: false }).or(page.getByLabel('Type multiple color names', { exact: false })).or(page.locator(`input[id*="Typemultiplecolornames" i], textarea[id*="Typemultiplecolornames" i], input[name*="Typemultiplecolornames" i], textarea[name*="Typemultiplecolornames" i], input[placeholder*="Type multiple color names" i], textarea[placeholder*="Type multiple color names" i], [aria-label*="Type multiple color names" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'Type multiple color names' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(TypemultiplecolornamesInput_16).toBeVisible();
    await TypemultiplecolornamesInput_16.fill('Blue');
    await page.waitForTimeout(300);
    await TypemultiplecolornamesInput_16.press('Enter');

    // Step 17: Verify that the selected colors contain 'Red'
    const selectedChip = page.locator('.auto-complete__multi-value, .auto-complete__value-container, [class*="multi-value"], [class*="chip"], [class*="tag"], #autoCompleteMultipleContainer').filter({ hasText: 'Red' }).first();
    await expect(selectedChip).toBeVisible({ timeout: 5000 });
    await expect(selectedChip).toContainText('Red');

    // Step 18: Verify that the selected colors contain 'Blue'
    const selectedChip_18 = page.locator('.auto-complete__multi-value, .auto-complete__value-container, [class*="multi-value"], [class*="chip"], [class*="tag"], #autoCompleteMultipleContainer').filter({ hasText: 'Blue' }).first();
    await expect(selectedChip_18).toBeVisible({ timeout: 5000 });
    await expect(selectedChip_18).toContainText('Blue');
  });
});
