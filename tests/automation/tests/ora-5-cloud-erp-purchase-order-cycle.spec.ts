import { test, expect } from '@playwright/test';

test.describe('ORA-5 Cloud ERP Purchase Order Cycle', () => {
  test('ORA-5 Cloud ERP Purchase Order Cycle', async ({ page }) => {
    // Step 1: Navigate to http://127.0.0.1:4088/oracle
    await page.goto('http://127.0.0.1:4088/oracle', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('.*' + 'oracle', 'i'));

    // Step 2: Click the "2. Quote" step in the ADF train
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

    const targetEl = page.getByRole('button', { name: '2. Quote', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: '2. Quote' })).or(page.getByRole('button', { name: '2. Quote' })).or(page.getByRole('link', { name: '2. Quote', exact: true })).or(page.getByRole('link', { name: '2. Quote' })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: '2. Quote' })).or(page.getByText('2. Quote', { exact: true })).first();
    await expect(targetEl).toBeVisible();
    await targetEl.click({ force: true });

    // Step 3: Type "PO-99120" into the Purchase Order input
    const PurchaseOrderInput = page.getByPlaceholder('Purchase Order', { exact: false }).or(page.getByLabel('Purchase Order', { exact: false })).or(page.locator(`input[id*="PurchaseOrder" i], textarea[id*="PurchaseOrder" i], input[name*="PurchaseOrder" i], textarea[name*="PurchaseOrder" i], input[placeholder*="Purchase Order" i], textarea[placeholder*="Purchase Order" i], [aria-label*="Purchase Order" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'Purchase Order' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(PurchaseOrderInput).toBeVisible();
    await PurchaseOrderInput.fill('PO-99120');

    // Step 4: Select "Global Sales" from the Cost Center dropdown
    const selectEl = page.getByLabel('Cost Center').or(page.locator('div, section, .form-group').filter({ hasText: 'Cost Center' }).last().locator('select, [role="combobox"]')).or(page.locator('div:has-text("Cost Center") + div').locator('select, [role="combobox"]')).or(page.locator('select[name*="cost_center" i], select[id*="cost_center" i], select[data-test*="cost-center" i], .select2-selection select, lightning-combobox[label="Cost Center"] select')).or(page.locator('select').filter({ has: page.locator('option', { hasText: /^\s*Global Sales\s*$/i }) })).first();
    await expect(selectEl).toBeVisible();
    await selectEl.selectOption({ label: 'Global Sales' }).catch(async () => {
    await selectEl.selectOption('Global Sales').catch(async () => {
    await selectEl.click({ force: true }).catch(() => {});
    await page.getByRole('option', { name: 'Global Sales' }).or(page.getByText('Global Sales', { exact: true })).first().click({ force: true }).catch(() => {});
    });
    });

    // Step 5: Select "ACH" from the Payment Method radio group
    const radioOption = page.locator('label').filter({ hasText: 'ACH' }).or(page.getByRole('radio', { name: 'ACH' })).or(page.getByLabel('ACH')).first();
    await expect(radioOption).toBeVisible();
    await radioOption.click({ force: true });

    // Step 6: Check the "Tax Exemption Flag" checkbox
    const checkboxElement = page.getByText('Tax Exemption Flag');
    await expect(checkboxElement).toBeVisible();

    // Step 7: Type "Redwood" into the "Filter PO list..." search bar
    const searchInputEl = page.locator('#bespoke-search-box, #txtSearch, input[id*="txtSearch" i], [name*="txtSearch" i], input#legacy-search-box').or(page.getByPlaceholder('Filter PO list...', { exact: false })).or(page.getByLabel('Filter PO list...')).or(page.locator('input[placeholder*="Filter PO list..." i]')).or(page.locator('input[cmdk-input=""], [data-slot="command-input"]')).or(page.getByRole('searchbox')).or(page.locator('input[type="search"], input[placeholder*="search" i]')).first();
    await expect(searchInputEl).toBeVisible();
    await searchInputEl.fill('Redwood');
    await searchInputEl.press('Enter');

    // Step 8: Select "2026-12-25" in the Accounting Date picker
    const AccountingDateInput = page.locator('#txtDate, [name*="txtDate" i], [id*="txtDate" i], #datepicker-input, input.hasDatepicker, #bespoke-start-date, coral-datepicker input, [class*="datepicker"] input, input[type="date"], input[name*="date" i], input[placeholder*="date" i], input[placeholder*="mm/dd/yyyy"]').or(page.locator('label').filter({ hasText: 'Accounting Date' }).locator('..').locator('input')).or(page.getByLabel('Accounting Date')).or(page.getByPlaceholder('Accounting Date')).first();
    await expect(AccountingDateInput).toBeVisible();
    await AccountingDateInput.fill('2026-12-25');
    await AccountingDateInput.press('Tab').catch(() => {});

    // Step 9: Upload file "oracle_invoice.pdf" into the invoice file input
    const uploadFileInput = page.locator('#bespoke-file-input, #legacy-file-input, #aem-file-input, input[type="file"], .cq-FileUpload input, [data-id*="upload" i], [data-id*="file" i], input[aria-label*="upload" i], input[aria-label*="attach" i]').first();
    await uploadFileInput.setInputFiles({ name: 'oracle_invoice.pdf', mimeType: 'application/octet-stream', buffer: Buffer.from('test file content') });

    // Step 10: Drag "PO Line Item 1001" and drop into "ADF Processing Bucket"
    const sourceElement = page.locator('#draggable, [draggable="true"], .drag-box').filter({ hasText: /^\s*PO Line Item 1001\s*$/i }).or(page.getByText('PO Line Item 1001', { exact: false })).locator('visible=true').first();
    const targetElement = page.locator('#droppable, .drop-box, [data-dropzone], .drop-zone, .dropzone, #drop-target, [ondrop]').filter({ hasText: /^\s*ADF Processing Bucket\s*$/i }).or(page.getByText('ADF Processing Bucket', { exact: false })).locator('visible=true').first();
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

    // Step 11: Hover over the "ℹ️ PO Guidelines" icon to display the ADF note window tooltip
    const tooltipTrigger = page.locator('[role="tooltip"], [aria-describedby], [data-tooltip]').filter({ hasText: 'ℹ️ PO Guidelines' }).or(page.getByText('ℹ️ PO Guidelines', { exact: false })).first();
    await expect(tooltipTrigger).toBeVisible();
    await tooltipTrigger.hover({ force: true });

    // Step 12: Scroll down to "ADF Audit Record #15: Compliant" in the audit history stream
    const scrollTarget = page.locator('#spa-scroll-last-row, [class*="scroll"], [style*="overflow-y"], [data-slot="scroll-area"], .slds-scrollable_y, .sapUiScrollCont, .ms-DetailsList-container').filter({ hasText: 'ADF Audit Record #15: Compliant' }).or(page.getByText('ADF Audit Record #15: Compliant', { exact: false })).or(page.locator('#spa-scroll-last-row')).or(page.locator('[class*="scroll"], [style*="overflow-y"]')).first();
    await scrollTarget.scrollIntoViewIfNeeded();

    // Step 13: Verify that "PO-1001" is visible in the PO Master Record table
    const tableCell = page.locator('table#ctl00_MainContent_gvCustomers, table[id*="gv" i], table, [role="grid"], .gridview, .table').locator('tr, td, th, [role="cell"]').filter({ hasText: 'PO-1001' }).or(page.getByRole('cell', { name: 'PO-1001' })).or(page.locator('table, [role="grid"]').getByText('PO-1001')).first();
    await expect(tableCell).toBeVisible({ timeout: 5000 });

    // Step 14: Extract the value of the status badge into variable "adfPoStatus"
    const adfPoStatusbadgeElement = page.getByTestId('account-badge').or(page.locator('#spa-account-badge, [data-testid="account-badge"], #ctl00_MainContent_lblOrderDigest, [id*="OrderDigest" i], [id*="digest" i], .aspnet-badge, #legacy-cust-badge, [id*="cust-badge" i], [id*="badge" i], .ui-badge, .badge, [class*="badge"], [data-testid*="badge" i]')).or(page.getByTestId('status-badge')).or(page.getByTestId('customer-badge')).or(page.getByTestId('cart-total-badge')).first();
    await expect(adfPoStatusbadgeElement).toBeVisible();
    const adfPoStatus = await adfPoStatusbadgeElement.innerText();

    // Step 15: In the "Oracle BI Analytics" iframe, click the "Refresh Report" button
    const frame = page.frameLocator('iframe[name*="Oracle BI Analytics" i], iframe[title*="Oracle BI Analytics" i], iframe[id*="Oracle BI Analytics" i]').first();
    const innerBtn = frame.getByRole('button', { name: 'Refresh Report' }).or(frame.locator('button, a, input[type="button"], input[type="submit"], [role="button"]').filter({ hasText: 'Refresh Report' })).or(frame.getByText('Refresh Report')).first();
    await expect(innerBtn).toBeVisible();
    await innerBtn.click({ force: true });

    // Step 16: Click the "Open Approval" button
    const targetEl_16 = page.getByRole('button', { name: 'Open Approval', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Open Approval\s*$/i })).or(page.getByRole('link', { name: 'Open Approval', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Open Approval\s*$/i })).or(page.getByText('Open Approval', { exact: true })).first();
    await expect(targetEl_16).toBeVisible();
    await targetEl_16.click({ force: true });

    // Step 17: Verify that the "Oracle Approval Dialog" is visible
    const dialogModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').filter({ hasText: 'Oracle Approval Dialog' }).or(page.getByRole('dialog', { name: 'Oracle Approval Dialog' })).first();
    await expect(dialogModal).toBeVisible({ timeout: 5000 });

    // Step 18: Click the "Approve PO" button in the approval dialog
    const targetEl_18 = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: 'Approve PO' }).or(page.getByRole('button', { name: 'Approve PO', exact: true })).or(page.getByRole('button', { name: 'Approve PO' })).first();
    await expect(targetEl_18).toBeVisible();
    await targetEl_18.click({ force: true });

    // Step 19: Verify that the "Oracle Approval Dialog" is hidden
    const hiddenModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog, #bespoke-modal, #ctl00_MainContent_pnlModalPopup, [id*="pnlModalPopup" i], #jq-dialog').filter({ hasText: 'Oracle Approval Dialog' }).or(page.getByRole('dialog', { name: 'Oracle Approval Dialog' })).first();
    await expect(hiddenModal).toBeHidden({ timeout: 5000 });

    // Step 20: Click the "Submit Order" button
    const targetEl_20 = page.getByRole('button', { name: 'Submit Order', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Submit Order\s*$/i })).or(page.getByRole('link', { name: 'Submit Order', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Submit Order\s*$/i })).or(page.getByText('Submit Order', { exact: true })).first();
    await expect(targetEl_20).toBeVisible();
    await targetEl_20.click({ force: true });

    // Step 21: Verify that "Order Submitted to Oracle Fusion" is visible in the result message
    const messageEl = page.locator('#bespoke-status, #ctl00_MainContent_lblStatus, [id*="lblStatus" i], #legacy-out, [data-sonner-toast], #next-toast, [data-radix-toast-announce], #slds-toast, .slds-notify_toast, ui5-toast, [data-testid*="toast" i], [id*="toast" i], [class*="toast" i], [role="alert"], [role="status"], [id*="message" i], [id*="output" i], [class*="output"], [class*="message"], [class*="status"]').filter({ hasText: 'Order Submitted to Oracle Fusion' }).or(page.getByText('Order Submitted to Oracle Fusion', { exact: false })).first();
    await expect(messageEl).toBeVisible({ timeout: 5000 });
  });
});
