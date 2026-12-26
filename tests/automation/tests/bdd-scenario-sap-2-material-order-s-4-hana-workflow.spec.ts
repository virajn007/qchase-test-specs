import { test, expect } from '@playwright/test';

test.describe('BDD Scenario: SAP-2 Material Order S/4HANA Workflow', () => {
  test('BDD Scenario: SAP-2 Material Order S/4HANA Workflow', async ({ page }) => {
    // Step 1: Navigate to test environment
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click the "2. In Production" process step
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

    const targetEl = page.getByRole('button', { name: '2. In Production', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: '2. In Production' })).or(page.getByRole('button', { name: '2. In Production' })).or(page.getByRole('link', { name: '2. In Production', exact: true })).or(page.getByRole('link', { name: '2. In Production' })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: '2. In Production' })).or(page.getByText('2. In Production', { exact: true })).first();
    await expect(targetEl).toBeVisible();
    await targetEl.click({ force: true });

    // Step 3: Type "MAT-9900" into the Material Number input
    const MaterialNumberInput = page.getByPlaceholder('Material Number', { exact: false }).or(page.getByLabel('Material Number', { exact: false })).or(page.locator(`input[id*="MaterialNumber" i], textarea[id*="MaterialNumber" i], input[name*="MaterialNumber" i], textarea[name*="MaterialNumber" i], input[placeholder*="Material Number" i], textarea[placeholder*="Material Number" i], [aria-label*="Material Number" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Material Number' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(MaterialNumberInput).toBeVisible();
    await MaterialNumberInput.fill('MAT-9900');

    // Step 4: Select "Rush Order" from the Order Type dropdown
    const selectEl = page.getByLabel('Order Type').or(page.locator('div, section, .form-group').filter({ hasText: 'Order Type' }).last().locator('select, [role="combobox"]')).or(page.locator('div:has-text("Order Type") + div').locator('select, [role="combobox"]')).or(page.locator('select[name*="order_type" i], select[id*="order_type" i], select[data-test*="order-type" i], .select2-selection select, lightning-combobox[label="Order Type"] select')).or(page.locator('select').filter({ has: page.locator('option', { hasText: /^\s*Rush Order\s*$/i }) })).first();
    await expect(selectEl).toBeVisible();
    await selectEl.selectOption({ label: 'Rush Order' }).catch(async () => {
    await selectEl.selectOption('Rush Order').catch(async () => {
    await selectEl.click({ force: true }).catch(() => {});
    await page.getByRole('option', { name: 'Rush Order' }).or(page.getByText('Rush Order', { exact: true })).first().click({ force: true }).catch(() => {});
    });
    });

    // Step 5: Select "Express Air" from the Delivery Priority radio group
    const radioOption = page.locator('label').filter({ hasText: 'Express Air' }).or(page.getByRole('radio', { name: 'Express Air' })).or(page.getByLabel('Express Air')).first();
    await expect(radioOption).toBeVisible();
    await radioOption.click({ force: true });

    // Step 6: Click the "QA Passed: OFF" switch to toggle QA inspection ON
    const switchElement = page.locator('#bespoke-terms-switch').or(page.getByRole('switch')).or(page.locator('[data-slot="switch"], [data-testid="radix-switch"], [role="switch"], button[role="switch"], coral-switch, #aem-cache-switch')).first();
    await expect(switchElement).toBeVisible();
    await switchElement.click({ force: true });

    // Step 7: Type "Bearings" into the "Search line items..." search bar
    const searchInputEl = page.locator('#bespoke-search-box, #txtSearch, input[id*="txtSearch" i], [name*="txtSearch" i], input#legacy-search-box').or(page.getByPlaceholder('Search line items...', { exact: false })).or(page.getByLabel('Search line items...')).or(page.locator('input[placeholder*="Search line items..." i]')).or(page.locator('input[cmdk-input=""], [data-slot="command-input"]')).or(page.getByRole('searchbox')).or(page.locator('input[type="search"], input[placeholder*="search" i]')).first();
    await expect(searchInputEl).toBeVisible();
    await searchInputEl.fill('Bearings');
    await searchInputEl.press('Enter');

    // Step 8: Select "2026-12-01" in the Posting Date picker
    const PostingDateInput = page.locator('#txtDate, [name*="txtDate" i], [id*="txtDate" i], #datepicker-input, input.hasDatepicker, #bespoke-start-date, coral-datepicker input, [class*="datepicker"] input, input[type="date"], input[name*="date" i], input[placeholder*="date" i], input[placeholder*="mm/dd/yyyy"]').or(page.locator('label').filter({ hasText: 'Posting Date' }).locator('..').locator('input')).or(page.getByLabel('Posting Date')).or(page.getByPlaceholder('Posting Date')).first();
    await expect(PostingDateInput).toBeVisible();
    await PostingDateInput.fill('2026-12-01');
    await PostingDateInput.press('Tab').catch(() => {});

    // Step 9: Upload file "delivery_note_sap.pdf" into the "Upload Delivery Note" input
    const uploadFileInput = page.locator('#bespoke-file-input, #legacy-file-input, #aem-file-input, input[type="file"], .cq-FileUpload input, [data-id*="upload" i], [data-id*="file" i], input[aria-label*="upload" i], input[aria-label*="attach" i]').first();
    await uploadFileInput.setInputFiles({ name: 'delivery_note_sap.pdf', mimeType: 'application/octet-stream', buffer: Buffer.from('test file content') });

    // Step 10: Drag "Material 50mm Bearings" and drop into "Staging Bin A1"
    const sourceElement = page.locator('#draggable, [draggable="true"], .drag-box').filter({ hasText: /^\s*Material 50mm Bearings\s*$/i }).or(page.getByText('Material 50mm Bearings', { exact: false })).locator('visible=true').first();
    const targetElement = page.locator('#droppable, .drop-box, [data-dropzone], .drop-zone, .dropzone, #drop-target, [ondrop]').filter({ hasText: /^\s*Staging Bin A1\s*$/i }).or(page.getByText('Staging Bin A1', { exact: false })).locator('visible=true').first();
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

    // Step 11: Hover over "ℹ️ Material Specs" to display the material tooltip
    const tooltipTrigger = page.locator('[role="tooltip"], [aria-describedby], [data-tooltip]').filter({ hasText: 'ℹ️ Material Specs' }).or(page.getByText('ℹ️ Material Specs', { exact: false })).first();
    await expect(tooltipTrigger).toBeVisible();
    await tooltipTrigger.hover({ force: true });

    // Step 12: Scroll down to "Item 15: Final Warehouse Inventory End" in the inventory stream
    const scrollTarget = page.locator('#spa-scroll-last-row, [class*="scroll"], [style*="overflow-y"], [data-slot="scroll-area"], .slds-scrollable_y, .sapUiScrollCont, .ms-DetailsList-container').filter({ hasText: 'Item 15: Final Warehouse Inventory End' }).or(page.getByText('Item 15: Final Warehouse Inventory End', { exact: false })).or(page.locator('#spa-scroll-last-row')).or(page.locator('[class*="scroll"], [style*="overflow-y"]')).first();
    await scrollTarget.scrollIntoViewIfNeeded();

    // Step 13: Click the "Inspect" button on row "0010"
    const targetEl_13 = page.locator('tr, [data-slot="table-row"]').filter({ hasText: '0010' }).locator('button, [data-slot="dropdown-trigger"]').filter({ hasText: 'Inspect' }).or(page.getByRole('button', { name: 'Inspect' })).first();
    await expect(targetEl_13).toBeVisible();
    await targetEl_13.click({ force: true });

    // Step 14: Extract the value of the status badge into variable "s4hanaStatus"
    const s4hanaStatusbadgeElement = page.getByTestId('account-badge').or(page.locator('#spa-account-badge, [data-testid="account-badge"], #ctl00_MainContent_lblOrderDigest, [id*="OrderDigest" i], [id*="digest" i], .aspnet-badge, #legacy-cust-badge, [id*="cust-badge" i], [id*="badge" i], .ui-badge, .badge, [class*="badge"], [data-testid*="badge" i]')).or(page.getByTestId('status-badge')).or(page.getByTestId('customer-badge')).or(page.getByTestId('cart-total-badge')).first();
    await expect(s4hanaStatusbadgeElement).toBeVisible();
    const s4hanaStatus = await s4hanaStatusbadgeElement.innerText();

    // Step 15: In the "SAP WebGUI" iframe, click the "SAP GUI Action" button
    const frame = page.frameLocator('iframe[name*="SAP WebGUI" i], iframe[title*="SAP WebGUI" i], iframe[id*="SAP WebGUI" i]').first();
    const innerBtn = frame.getByRole('button', { name: 'SAP GUI Action' }).or(frame.locator('button, a, input[type="button"], input[type="submit"], [role="button"]').filter({ hasText: 'SAP GUI Action' })).or(frame.getByText('SAP GUI Action')).first();
    await expect(innerBtn).toBeVisible();
    await innerBtn.click({ force: true });

    // Step 16: Click the "Inspect Receipt" button
    const targetEl_16 = page.getByRole('button', { name: 'Inspect Receipt', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: 'Inspect Receipt' })).or(page.getByRole('button', { name: 'Inspect Receipt' })).or(page.getByRole('link', { name: 'Inspect Receipt', exact: true })).or(page.getByRole('link', { name: 'Inspect Receipt' })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: 'Inspect Receipt' })).or(page.getByText('Inspect Receipt', { exact: true })).first();
    await expect(targetEl_16).toBeVisible();
    await targetEl_16.click({ force: true });

    // Step 17: Verify that the "Confirm SAP Goods Receipt" dialog is visible
    const dialogModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').filter({ hasText: 'Confirm SAP Goods Receipt' }).or(page.getByRole('dialog', { name: 'Confirm SAP Goods Receipt' })).first();
    await expect(dialogModal).toBeVisible({ timeout: 5000 });

    // Step 18: Click the "Cancel" button in the confirmation dialog
    const targetEl_18 = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Cancel\s*$/i }).or(page.getByRole('button', { name: 'Cancel', exact: true })).or(page.getByRole('button', { name: 'Cancel' })).first();
    await expect(targetEl_18).toBeVisible();
    await targetEl_18.click({ force: true });

    // Step 19: Verify that the "Confirm SAP Goods Receipt" dialog is hidden
    const hiddenModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog, #bespoke-modal, #ctl00_MainContent_pnlModalPopup, [id*="pnlModalPopup" i], #jq-dialog').filter({ hasText: 'Confirm SAP Goods Receipt' }).or(page.getByRole('dialog', { name: 'Confirm SAP Goods Receipt' })).first();
    await expect(hiddenModal).toBeHidden({ timeout: 5000 });

    // Step 20: Click the "Post Document" button
    const targetEl_20 = page.getByRole('button', { name: 'Post Document', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: 'Post Document' })).or(page.getByRole('button', { name: 'Post Document' })).or(page.getByRole('link', { name: 'Post Document', exact: true })).or(page.getByRole('link', { name: 'Post Document' })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: 'Post Document' })).or(page.getByText('Post Document', { exact: true })).first();
    await expect(targetEl_20).toBeVisible();
    await targetEl_20.click({ force: true });

    // Step 21: Verify that "SAP Document 1000921 Posted Successfully" is visible in the message toast
    const messageEl = page.locator('#bespoke-status, #ctl00_MainContent_lblStatus, [id*="lblStatus" i], #legacy-out, [data-sonner-toast], #next-toast, [data-radix-toast-announce], #slds-toast, .slds-notify_toast, ui5-toast, [data-testid*="toast" i], [id*="toast" i], [class*="toast" i], [role="alert"], [role="status"], [id*="message" i], [id*="output" i], [class*="output"], [class*="message"], [class*="status"]').filter({ hasText: 'SAP Document 1000921 Posted Successfully' }).or(page.getByText('SAP Document 1000921 Posted Successfully', { exact: false })).first();
    await expect(messageEl).toBeVisible({ timeout: 5000 });
  });
});
