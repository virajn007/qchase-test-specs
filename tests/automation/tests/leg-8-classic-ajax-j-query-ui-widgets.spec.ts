import { test, expect } from '@playwright/test';

test.describe('LEG-8 Classic AJAX & jQuery UI Widgets', () => {
  test('LEG-8 Classic AJAX & jQuery UI Widgets', async ({ page }) => {
    // Step 1: Navigate to http://127.0.0.1:4088/legacy
    await page.goto('http://127.0.0.1:4088/legacy', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('.*' + 'legacy', 'i'));

    // Step 2: Type "Acme Global Enterprise" into the Customer Name input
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

    const CustomerNameInput = page.getByPlaceholder('Customer Name', { exact: false }).or(page.getByLabel('Customer Name', { exact: false })).or(page.locator(`input[id*="CustomerName" i], textarea[id*="CustomerName" i], input[name*="CustomerName" i], textarea[name*="CustomerName" i], input[placeholder*="Customer Name" i], textarea[placeholder*="Customer Name" i], [aria-label*="Customer Name" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'Customer Name' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(CustomerNameInput).toBeVisible();
    await CustomerNameInput.fill('Acme Global Enterprise');

    // Step 3: Select "United Kingdom" from the Select2 Country dropdown
    const selectEl = page.getByLabel('Select2 Country').or(page.locator('div, section, .form-group').filter({ hasText: 'Select2 Country' }).last().locator('select, [role="combobox"]')).or(page.locator('div:has-text("Select2 Country") + div').locator('select, [role="combobox"]')).or(page.locator('select[name*="select2_country" i], select[id*="select2_country" i], select[data-test*="select2-country" i], .select2-selection select, lightning-combobox[label="Select2 Country"] select')).or(page.locator('select').filter({ has: page.locator('option', { hasText: /^\s*United Kingdom\s*$/i }) })).first();
    await expect(selectEl).toBeVisible();
    await selectEl.selectOption({ label: 'United Kingdom' }).catch(async () => {
    await selectEl.selectOption('United Kingdom').catch(async () => {
    await selectEl.click({ force: true }).catch(() => {});
    await page.getByRole('option', { name: 'United Kingdom' }).or(page.getByText('United Kingdom', { exact: true })).first().click({ force: true }).catch(() => {});
    });
    });

    // Step 4: Select "Gold" from the Account Tier radio group
    const radioOption = page.locator('label').filter({ hasText: 'Gold' }).or(page.getByRole('radio', { name: 'Gold' })).or(page.getByLabel('Gold')).first();
    await expect(radioOption).toBeVisible();
    await radioOption.click({ force: true });

    // Step 5: Check the "Accept Terms" checkbox
    const checkboxElement = page.locator('label').filter({ hasText: 'Accept Terms' }).or(page.getByLabel('Accept Terms')).or(page.locator('.rc-tree-treenode, .rct-node').filter({ hasText: 'Accept Terms' }).locator('.rc-tree-checkbox, .rct-checkbox')).or(page.locator('input[type="checkbox"], [role="checkbox"]').filter({ hasText: 'Accept Terms' })).first();
    await expect(checkboxElement).toBeVisible();
    await checkboxElement.click({ force: true });

    // Step 6: Type "Acme" into the "Search customer table..." search bar
    const searchInputEl = page.locator('#bespoke-search-box, #txtSearch, input[id*="txtSearch" i], [name*="txtSearch" i], input#legacy-search-box').or(page.getByPlaceholder('Search customer table...', { exact: false })).or(page.getByLabel('Search customer table...')).or(page.locator('input[placeholder*="Search customer table..." i]')).or(page.locator('input[cmdk-input=""], [data-slot="command-input"]')).or(page.getByRole('searchbox')).or(page.locator('input[type="search"], input[placeholder*="search" i]')).first();
    await expect(searchInputEl).toBeVisible();
    await searchInputEl.fill('Acme');
    await searchInputEl.press('Enter');

    // Step 7: Click the Appointment Date field and select "23" from the calendar popup
    const AppointmentDateInput = page.locator('#txtDate, [name*="txtDate" i], [id*="txtDate" i], #datepicker-input, input.hasDatepicker, #bespoke-start-date, coral-datepicker input, [class*="datepicker"] input, input[type="date"], input[name*="date" i], input[placeholder*="date" i], input[placeholder*="mm/dd/yyyy"]').or(page.locator('label').filter({ hasText: 'Appointment Date' }).locator('..').locator('input')).or(page.getByLabel('Appointment Date')).or(page.getByPlaceholder('Appointment Date')).first();
    await expect(AppointmentDateInput).toBeVisible();
    await AppointmentDateInput.click({ force: true });
    const dateCell = page.locator('#ui-datepicker-div, .ui-datepicker, coral-datepicker, table[class*="datepicker"], table').locator('td, a, button').filter({ hasText: '23' }).or(page.getByRole('cell', { name: '23', exact: true })).or(page.getByRole('button', { name: '23', exact: true })).or(page.getByText('23', { exact: true })).first();
    if (await dateCell.isVisible({ timeout: 2500 }).catch(() => false)) {
    await dateCell.click({ force: true });
    await AppointmentDateInput.fill('23').catch(() => {});
    }

    // Step 8: Upload file "customer_profile.pdf" into the document file input
    const uploadFileInput = page.locator('#bespoke-file-input, #legacy-file-input, #aem-file-input, input[type="file"], .cq-FileUpload input, [data-id*="upload" i], [data-id*="file" i], input[aria-label*="upload" i], input[aria-label*="attach" i]').first();
    await uploadFileInput.setInputFiles({ name: 'customer_profile.pdf', mimeType: 'application/octet-stream', buffer: Buffer.from('test file content') });

    // Step 9: Drag "Draggable Customer #99" and drop into "Active Accounts Droppable"
    const sourceElement = page.locator('#draggable, [draggable="true"], .drag-box').filter({ hasText: /^\s*Draggable Customer #99\s*$/i }).or(page.getByText('Draggable Customer #99', { exact: false })).locator('visible=true').first();
    const targetElement = page.locator('#droppable, .drop-box, [data-dropzone], .drop-zone, .dropzone, #drop-target, [ondrop]').filter({ hasText: /^\s*Active Accounts Droppable\s*$/i }).or(page.getByText('Active Accounts Droppable', { exact: false })).locator('visible=true').first();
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

    // Step 10: Hover over "Hover for Help" to display the jQuery UI tooltip bubble
    const tooltipTrigger = page.locator('[role="tooltip"], [aria-describedby], [data-tooltip]').filter({ hasText: 'Hover for Help' }).or(page.getByText('Hover for Help', { exact: false })).first();
    await expect(tooltipTrigger).toBeVisible();
    await tooltipTrigger.hover({ force: true });

    // Step 11: Scroll down to "Legacy Row #15: Archival Target Reached" in the event log
    const scrollTarget = page.locator('#spa-scroll-last-row, [class*="scroll"], [style*="overflow-y"], [data-slot="scroll-area"], .slds-scrollable_y, .sapUiScrollCont, .ms-DetailsList-container').filter({ hasText: 'Legacy Row #15: Archival Target Reached' }).or(page.getByText('Legacy Row #15: Archival Target Reached', { exact: false })).or(page.locator('#spa-scroll-last-row')).or(page.locator('[class*="scroll"], [style*="overflow-y"]')).first();
    await scrollTarget.scrollIntoViewIfNeeded();

    // Step 12: Click the "Edit" button on row "CUST-101"
    const targetEl = page.locator('tr, [data-slot="table-row"]').filter({ hasText: 'CUST-101' }).locator('button, [data-slot="dropdown-trigger"]').filter({ hasText: 'Edit' }).or(page.getByRole('button', { name: 'Edit' })).first();
    await expect(targetEl).toBeVisible();
    await targetEl.click({ force: true });

    // Step 13: Extract the value of the customer badge into variable "custBadge"
    const custBadgebadgeElement = page.getByTestId('account-badge').or(page.locator('#spa-account-badge, [data-testid="account-badge"], #ctl00_MainContent_lblOrderDigest, [id*="OrderDigest" i], [id*="digest" i], .aspnet-badge, #legacy-cust-badge, [id*="cust-badge" i], [id*="badge" i], .ui-badge, .badge, [class*="badge"], [data-testid*="badge" i]')).or(page.getByTestId('customer-badge')).or(page.getByTestId('customer-badge')).or(page.getByTestId('cart-total-badge')).first();
    await expect(custBadgebadgeElement).toBeVisible();
    const custBadge = await custBadgebadgeElement.innerText();

    // Step 14: In the "Legacy Frame" iframe, click the "Legacy Frame Action" button
    const frame = page.frameLocator('iframe[name*="Legacy Frame" i], iframe[title*="Legacy Frame" i], iframe[id*="Legacy Frame" i]').first();
    const innerBtn = frame.getByRole('button', { name: 'Legacy Frame Action' }).or(frame.locator('button, a, input[type="button"], input[type="submit"], [role="button"]').filter({ hasText: 'Legacy Frame Action' })).or(frame.getByText('Legacy Frame Action')).first();
    await expect(innerBtn).toBeVisible();
    await innerBtn.click({ force: true });

    // Step 15: Click the "Open Dialog" button
    const targetEl_15 = page.getByRole('button', { name: 'Open Dialog', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Open Dialog\s*$/i })).or(page.getByRole('link', { name: 'Open Dialog', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Open Dialog\s*$/i })).or(page.getByText('Open Dialog', { exact: true })).first();
    await expect(targetEl_15).toBeVisible();
    await targetEl_15.click({ force: true });

    // Step 16: Verify that the "jQuery UI Dialog" is visible
    const dialogModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').filter({ hasText: 'jQuery UI Dialog' }).or(page.getByRole('dialog', { name: 'jQuery UI Dialog' })).first();
    await expect(dialogModal).toBeVisible({ timeout: 5000 });

    // Step 17: Click the close button "✕" on the dialog
    const targetEl_17 = page.locator('.ui-dialog-titlebar-close, button.close, [aria-label*="close" i]').or(page.getByRole('button', { name: '✕' })).or(page.getByText('✕')).first();
    await expect(targetEl_17).toBeVisible();
    await targetEl_17.click({ force: true });

    // Step 18: Verify that the "jQuery UI Dialog" is hidden
    const hiddenModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog, #bespoke-modal, #ctl00_MainContent_pnlModalPopup, [id*="pnlModalPopup" i], #jq-dialog').filter({ hasText: 'jQuery UI Dialog' }).or(page.getByRole('dialog', { name: 'jQuery UI Dialog' })).first();
    await expect(hiddenModal).toBeHidden({ timeout: 5000 });

    // Step 19: Click the "Submit Order" button
    const targetEl_19 = page.getByRole('button', { name: 'Submit Order', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Submit Order\s*$/i })).or(page.getByRole('link', { name: 'Submit Order', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Submit Order\s*$/i })).or(page.getByText('Submit Order', { exact: true })).first();
    await expect(targetEl_19).toBeVisible();
    await targetEl_19.click({ force: true });

    // Step 20: Verify that "Legacy Order Submitted Successfully!" is visible in the output message
    const messageEl = page.locator('#bespoke-status, #ctl00_MainContent_lblStatus, [id*="lblStatus" i], #legacy-out, [role="alert"], [id*="message" i], [id*="output" i], [class*="output"], [class*="message"], [class*="status"]').filter({ hasText: 'Legacy Order Submitted Successfully!' }).or(page.getByText('Legacy Order Submitted Successfully!', { exact: false })).first();
    await expect(messageEl).toBeVisible({ timeout: 5000 });
  });
});
