import { test, expect } from '@playwright/test';

test.describe('DemoQA: Journey 7: Dropdowns, Tabs, Dynamic Timing & Drag-and-Drop', () => {
  test('DemoQA: Journey 7: Dropdowns, Tabs, Dynamic Timing & Drag-and-Drop', async ({ page }) => {
    // Step 1: Navigate to the test environment
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click on the 'Widgets' card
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

    const targetEl = page.locator('.header-wrapper, .card-header, .accordion-header').filter({ hasText: 'Widgets' }).or(page.getByRole('button', { name: 'Widgets', exact: true })).or(page.getByRole('link', { name: 'Widgets', exact: true })).or(page.locator('.card, .card-body').filter({ hasText: 'Widgets' })).or(page.getByText('Widgets', { exact: true })).first();
    await expect(targetEl).toBeVisible();
    await targetEl.click({ force: true });
    await page.waitForTimeout(400);

    // Step 3: Click on the 'Select Menu' menu
    const targetEl_3 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Select Menu\s*$/i }).or(page.getByRole('menuitem', { name: 'Select Menu', exact: true })).or(page.getByRole('option', { name: 'Select Menu', exact: true })).or(page.getByRole('link', { name: 'Select Menu', exact: true })).or(page.getByRole('button', { name: 'Select Menu', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Select Menu\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Select Menu' })).or(page.getByText('Select Menu', { exact: true })).first();
    await expect(targetEl_3).toBeVisible();
    await targetEl_3.click({ timeout: 10000 }).catch(() => targetEl_3.click({ force: true }));

    // Step 4: Select 'Purple' from the 'Old Style Select Menu' dropdown
    const selectEl = page.getByLabel('Old Style Select Menu').or(page.locator('div, section, .form-group').filter({ hasText: 'Old Style Select Menu' }).last().locator('select, [role="combobox"]')).or(page.locator('div:has-text("Old Style Select Menu") + div').locator('select, [role="combobox"]')).or(page.locator('select[name*="old_style_select_menu" i], select[id*="old_style_select_menu" i], select[data-test*="old-style-select-menu" i], .select2-selection select, lightning-combobox[label="Old Style Select Menu"] select')).or(page.locator('select').filter({ has: page.locator('option', { hasText: /^\s*Purple\s*$/i }) })).first();
    await expect(selectEl).toBeVisible();
    await selectEl.selectOption({ label: 'Purple' }).catch(async () => {
    await selectEl.selectOption('Purple').catch(async () => {
    await selectEl.click({ force: true }).catch(() => {});
    await page.getByRole('option', { name: 'Purple' }).or(page.getByText('Purple', { exact: true })).first().click({ force: true }).catch(() => {});
    });
    });

    // Step 5: Verify that 'Old Style Select Menu' has value 'Purple'
    const selectEl_5 = page.getByLabel('Old Style Select Menu').or(page.locator('div, section, .form-group').filter({ hasText: 'Old Style Select Menu' }).last().locator('select, [role="combobox"]')).or(page.locator('div:has-text("Old Style Select Menu") + div').locator('select, [role="combobox"]')).or(page.locator('select[name*="old_style_select_menu" i], select[id*="old_style_select_menu" i], select[data-test*="old-style-select-menu" i], .select2-selection select, lightning-combobox[label="Old Style Select Menu"] select')).or(page.locator('select').filter({ has: page.locator('option', { hasText: /^\s*Purple\s*$/i }) })).first();
    await expect(selectEl_5).toBeVisible();
    await expect(async () => {
    const selectedVal = await selectEl_5.evaluate((el) => {
    if (el && el.tagName && el.tagName.toLowerCase() === 'select') {
    const opt = el.options[el.selectedIndex];
    return opt ? [opt.text, opt.label, opt.value].filter(Boolean).join(' ') : '';
    }
    return 'value' in el ? String(el.value || '') : (el.textContent || '');
    });
    expect(selectedVal.trim().toLowerCase()).toContain('purple');
    }).toPass({ timeout: 5000 });

    // Step 6: Click on the 'Tabs' menu
    const targetEl_6 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Tabs\s*$/i }).or(page.getByRole('menuitem', { name: 'Tabs', exact: true })).or(page.getByRole('option', { name: 'Tabs', exact: true })).or(page.getByRole('link', { name: 'Tabs', exact: true })).or(page.getByRole('button', { name: 'Tabs', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Tabs\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Tabs' })).or(page.getByText('Tabs', { exact: true })).first();
    await expect(targetEl_6).toBeVisible();
    await targetEl_6.click({ timeout: 10000 }).catch(() => targetEl_6.click({ force: true }));

    // Step 7: Click on the 'Origin' tab
    const targetEl_7 = page.getByRole('tab', { name: 'Origin' }).or(page.locator('[role="tab"], .tab, [class*="tab"]').filter({ hasText: 'Origin' })).or(page.getByText('Origin', { exact: false })).first();
    await expect(targetEl_7).toBeVisible();
    await targetEl_7.click({ force: true });

    // Step 8: Verify that the 'Origin' tab content is visible
    const tabPanel = page.getByRole('tabpanel', { name: 'Origin' }).or(page.locator('[role="tabpanel"][id*="origin" i], .tab-pane.active, [role="tabpanel"].show')).first();
    await expect(tabPanel).toBeVisible({ timeout: 5000 });

    // Step 9: Verify that the 'More' tab is disabled
    await expect(page.getByRole('tab', { name: 'More' }).or(page.getByRole('radio', { name: 'More' })).or(page.getByRole('checkbox', { name: 'More' })).or(page.locator('label').filter({ hasText: 'More' }).locator('..').locator('input')).or(page.getByLabel('More')).or(page.getByRole('button', { name: 'More' })).first()).toBeDisabled();

    // Step 10: Click on the 'Elements' card
    const targetEl_10 = page.locator('.header-wrapper, .card-header, .accordion-header').filter({ hasText: 'Elements' }).or(page.getByRole('button', { name: 'Elements', exact: true })).or(page.getByRole('link', { name: 'Elements', exact: true })).or(page.locator('.card, .card-body').filter({ hasText: 'Elements' })).or(page.getByText('Elements', { exact: true })).first();
    await expect(targetEl_10).toBeVisible();
    await targetEl_10.click({ force: true });
    await page.waitForTimeout(400);

    // Step 11: Click on the 'Dynamic Properties' menu
    const targetEl_11 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Dynamic Properties\s*$/i }).or(page.getByRole('menuitem', { name: 'Dynamic Properties', exact: true })).or(page.getByRole('option', { name: 'Dynamic Properties', exact: true })).or(page.getByRole('link', { name: 'Dynamic Properties', exact: true })).or(page.getByRole('button', { name: 'Dynamic Properties', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Dynamic Properties\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Dynamic Properties' })).or(page.getByText('Dynamic Properties', { exact: true })).first();
    await expect(targetEl_11).toBeVisible();
    await targetEl_11.click({ timeout: 10000 }).catch(() => targetEl_11.click({ force: true }));

    // Step 12: Verify that the 'Will enable 5 seconds' button is disabled
    await expect(page.getByRole('tab', { name: 'Will enable 5 seconds' }).or(page.getByRole('radio', { name: 'Will enable 5 seconds' })).or(page.getByRole('checkbox', { name: 'Will enable 5 seconds' })).or(page.locator('label').filter({ hasText: 'Will enable 5 seconds' }).locator('..').locator('input')).or(page.getByLabel('Will enable 5 seconds')).or(page.getByRole('button', { name: 'Will enable 5 seconds' })).first()).toBeDisabled();

    // Step 13: Wait 6 seconds
    await page.waitForTimeout(6000);

    // Step 14: Verify that the 'Will enable 5 seconds' button is enabled
    const enabledEl = page.getByRole('button', { name: 'Will enable 5 seconds' }).or(page.getByRole('tab', { name: 'Will enable 5 seconds' })).or(page.getByRole('radio', { name: 'Will enable 5 seconds' })).or(page.getByRole('checkbox', { name: 'Will enable 5 seconds' })).or(page.getByLabel('Will enable 5 seconds')).or(page.locator('button, input, select').filter({ hasText: 'Will enable 5 seconds' })).first();
    await expect(enabledEl).toBeEnabled({ timeout: 5000 });

    // Step 15: Verify that the 'Visible After 5 Seconds' button is visible
    const elementElement = page.getByText('Visible After 5 Seconds');
    await expect(elementElement).toBeVisible();

    // Step 16: Click on the 'Interactions' card
    const targetEl_16 = page.locator('.header-wrapper, .card-header, .accordion-header').filter({ hasText: 'Interactions' }).or(page.getByRole('button', { name: 'Interactions', exact: true })).or(page.getByRole('link', { name: 'Interactions', exact: true })).or(page.locator('.card, .card-body').filter({ hasText: 'Interactions' })).or(page.getByText('Interactions', { exact: true })).first();
    await expect(targetEl_16).toBeVisible();
    await targetEl_16.click({ force: true });
    await page.waitForTimeout(400);

    // Step 17: Click on the 'Droppable' menu
    const targetEl_17 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Droppable\s*$/i }).or(page.getByRole('menuitem', { name: 'Droppable', exact: true })).or(page.getByRole('option', { name: 'Droppable', exact: true })).or(page.getByRole('link', { name: 'Droppable', exact: true })).or(page.getByRole('button', { name: 'Droppable', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Droppable\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Droppable' })).or(page.getByText('Droppable', { exact: true })).first();
    await expect(targetEl_17).toBeVisible();
    await targetEl_17.click({ timeout: 10000 }).catch(() => targetEl_17.click({ force: true }));

    // Step 18: Drag 'Drag me' and drop into 'Drop here'
    const sourceElement = page.locator('#draggable, [draggable="true"], .drag-box').filter({ hasText: /^\s*Drag me\s*$/i }).or(page.getByText('Drag me', { exact: false })).locator('visible=true').first();
    const targetElement = page.locator('#droppable, .drop-box, [data-dropzone], .drop-zone, .dropzone, #drop-target, [ondrop]').filter({ hasText: /^\s*Drop here\s*$/i }).or(page.getByText('Drop here', { exact: false })).locator('visible=true').first();
    await expect(sourceElement).toBeVisible();
    await expect(targetElement).toBeVisible();
    await targetElement.scrollIntoViewIfNeeded().catch(() => {});
    await sourceElement.scrollIntoViewIfNeeded().catch(() => {});
    const beforeDropText = await targetElement.innerText().catch(() => '');
    const beforeSrcBox = await sourceElement.boundingBox().catch(() => null);
    await sourceElement.dragTo(targetElement, { timeout: 15000 }).catch(async () => {
    if ((await targetElement.count().catch(() => 0)) > 0) {
    await sourceElement.dragTo(targetElement, { force: true }).catch(() => {});
    }
    });
    const dstStillPresent = (await targetElement.count().catch(() => 0)) > 0;
    const afterDropText = dstStillPresent ? await targetElement.innerText().catch(() => '') : '';
    const afterSrcBox = await sourceElement.boundingBox().catch(() => null);
    const didMove = Boolean(beforeSrcBox && afterSrcBox && (Math.abs(afterSrcBox.x - beforeSrcBox.x) > 5 || Math.abs(afterSrcBox.y - beforeSrcBox.y) > 5));
    if (dstStillPresent && !didMove && afterDropText === beforeDropText) {
    await targetElement.scrollIntoViewIfNeeded().catch(() => {});
    await sourceElement.scrollIntoViewIfNeeded().catch(() => {});
    await sourceElement.dragTo(targetElement, { timeout: 15000 }).catch(() => sourceElement.dragTo(targetElement, { force: true }));
    }

    // Step 19: Verify that the drop area displays 'Dropped!'
    const dropArea = page.locator('#droppable, [id*="droppable" i], .drop-box, [data-dropzone], .drop-zone, .dropzone').filter({ hasText: 'Dropped!' }).locator('visible=true').first();
    await expect(dropArea).toBeVisible({ timeout: 5000 });
    await expect(dropArea).toContainText('Dropped!');
  });
});
