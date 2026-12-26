import { test, expect } from '@playwright/test';

test.describe('DYN-3 Account Entity & PCF WebResource', () => {
  test('DYN-3 Account Entity & PCF WebResource', async ({ page }) => {
    // Step 1: Navigate to http://127.0.0.1:4088/dynamics
    await page.goto('http://127.0.0.1:4088/dynamics', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('.*' + 'dynamics', 'i'));

    // Step 2: Click the "2. Develop" stage in the business process flow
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

    const targetEl = page.locator('.slds-path__item, .bpf-stage, [data-id*="stage"], [class*="stage"], [role="option"], [role="button"]').filter({ hasText: '2. Develop' }).or(page.getByRole('button', { name: '2. Develop' })).or(page.getByRole('option', { name: '2. Develop' })).or(page.getByText('2. Develop', { exact: false })).first();
    await expect(targetEl).toBeVisible();
    await targetEl.click({ force: true });

    // Step 3: Type "Contoso Global Enterprise" into the Account Name input
    const AccountNameInput = page.getByPlaceholder('Account Name', { exact: false }).or(page.getByLabel('Account Name', { exact: false })).or(page.locator(`input[id*="AccountName" i], textarea[id*="AccountName" i], input[name*="AccountName" i], textarea[name*="AccountName" i], input[placeholder*="Account Name" i], textarea[placeholder*="Account Name" i], [aria-label*="Account Name" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'Account Name' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(AccountNameInput).toBeVisible();
    await AccountNameInput.fill('Contoso Global Enterprise');

    // Step 4: Select "Financial Services" from the Industry dropdown
    const selectEl = page.getByLabel('Industry').or(page.locator('div, section, .form-group').filter({ hasText: 'Industry' }).last().locator('select, [role="combobox"]')).or(page.locator('div:has-text("Industry") + div').locator('select, [role="combobox"]')).or(page.locator('select[name*="industry" i], select[id*="industry" i], select[data-test*="industry" i], .select2-selection select, lightning-combobox[label="Industry"] select')).or(page.locator('select').filter({ has: page.locator('option', { hasText: /^\s*Financial Services\s*$/i }) })).first();
    await expect(selectEl).toBeVisible();
    await selectEl.selectOption({ label: 'Financial Services' }).catch(async () => {
    await selectEl.selectOption('Financial Services').catch(async () => {
    await selectEl.click({ force: true }).catch(() => {});
    await page.getByRole('option', { name: 'Financial Services' }).or(page.getByText('Financial Services', { exact: true })).first().click({ force: true }).catch(() => {});
    });
    });

    // Step 5: Select "Net 30" from the Payment Terms radio group
    const radioOption = page.locator('label').filter({ hasText: 'Net 30' }).or(page.getByRole('radio', { name: 'Net 30' })).or(page.getByLabel('Net 30')).first();
    await expect(radioOption).toBeVisible();
    await radioOption.click({ force: true });

    // Step 6: Click the "Credit Hold: Inactive" switch to toggle credit review ON
    const switchElement = page.locator('#bespoke-terms-switch').or(page.getByRole('switch')).or(page.locator('[data-slot="switch"], [data-testid="radix-switch"], [role="switch"], button[role="switch"], coral-switch, #aem-cache-switch')).first();
    await expect(switchElement).toBeVisible();
    await switchElement.click({ force: true });

    // Step 7: Type "Alice" into the "Quick find contacts..." search bar
    const searchInputEl = page.locator('#bespoke-search-box, #txtSearch, input[id*="txtSearch" i], [name*="txtSearch" i], input#legacy-search-box').or(page.getByPlaceholder('Quick find contacts...', { exact: false })).or(page.getByLabel('Quick find contacts...')).or(page.locator('input[placeholder*="Quick find contacts..." i]')).or(page.locator('input[cmdk-input=""], [data-slot="command-input"]')).or(page.getByRole('searchbox')).or(page.locator('input[type="search"], input[placeholder*="search" i]')).first();
    await expect(searchInputEl).toBeVisible();
    await searchInputEl.fill('Alice');
    await searchInputEl.press('Enter');

    // Step 8: Select "2026-12-15" in the Contract Start Date picker
    const ContractStartDateInput = page.locator('#txtDate, [name*="txtDate" i], [id*="txtDate" i], #datepicker-input, input.hasDatepicker, #bespoke-start-date, coral-datepicker input, [class*="datepicker"] input, input[type="date"], input[name*="date" i], input[placeholder*="date" i], input[placeholder*="mm/dd/yyyy"]').or(page.locator('label').filter({ hasText: 'Contract Start Date' }).locator('..').locator('input')).or(page.getByLabel('Contract Start Date')).or(page.getByPlaceholder('Contract Start Date')).first();
    await expect(ContractStartDateInput).toBeVisible();
    await ContractStartDateInput.fill('2026-12-15');
    await ContractStartDateInput.press('Tab').catch(() => {});

    // Step 9: Upload file "credit_application.pdf" into the "Attach File" input
    const uploadFileInput = page.locator('#bespoke-file-input, #legacy-file-input, #aem-file-input, input[type="file"], .cq-FileUpload input, [data-id*="upload" i], [data-id*="file" i], input[aria-label*="upload" i], input[aria-label*="attach" i]').first();
    await uploadFileInput.setInputFiles({ name: 'credit_application.pdf', mimeType: 'application/octet-stream', buffer: Buffer.from('test file content') });

    // Step 10: Drag "Review Contract" and drop into "Completed Activities"
    const sourceElement = page.locator('#draggable, [draggable="true"], .drag-box').filter({ hasText: /^\s*Review Contract\s*$/i }).or(page.getByText('Review Contract', { exact: false })).locator('visible=true').first();
    const targetElement = page.locator('#droppable, .drop-box, [data-dropzone], .drop-zone, .dropzone, #drop-target, [ondrop]').filter({ hasText: /^\s*Completed Activities\s*$/i }).or(page.getByText('Completed Activities', { exact: false })).locator('visible=true').first();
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

    // Step 11: Hover over the "ℹ️ Account Info" button to display the account tooltip
    const tooltipTrigger = page.locator('[role="tooltip"], [aria-describedby], [data-tooltip]').filter({ hasText: 'ℹ️ Account Info' }).or(page.getByText('ℹ️ Account Info', { exact: false })).first();
    await expect(tooltipTrigger).toBeVisible();
    await tooltipTrigger.hover({ force: true });

    // Step 12: Scroll down to "Contact Record #15: Executive Sponsor" in the audit history
    const scrollTarget = page.locator('#spa-scroll-last-row, [class*="scroll"], [style*="overflow-y"], [data-slot="scroll-area"], .slds-scrollable_y, .sapUiScrollCont, .ms-DetailsList-container').filter({ hasText: 'Contact Record #15: Executive Sponsor' }).or(page.getByText('Contact Record #15: Executive Sponsor', { exact: false })).or(page.locator('#spa-scroll-last-row')).or(page.locator('[class*="scroll"], [style*="overflow-y"]')).first();
    await scrollTarget.scrollIntoViewIfNeeded();

    // Step 13: Verify that "Alice Parker" is visible in the associated contacts grid
    const tableCell = page.locator('table#ctl00_MainContent_gvCustomers, table[id*="gv" i], table, [role="grid"], .gridview, .table').locator('tr, td, th, [role="cell"]').filter({ hasText: 'Alice Parker' }).or(page.getByRole('cell', { name: 'Alice Parker' })).or(page.locator('table, [role="grid"]').getByText('Alice Parker')).first();
    await expect(tableCell).toBeVisible({ timeout: 5000 });

    // Step 14: Extract the value of the header SLA badge into variable "slaTier"
    const slaTierbadgeElement = page.getByTestId('account-badge').or(page.locator('#spa-account-badge, [data-testid="account-badge"], #ctl00_MainContent_lblOrderDigest, [id*="OrderDigest" i], [id*="digest" i], .aspnet-badge, #legacy-cust-badge, [id*="cust-badge" i], [id*="badge" i], .ui-badge, .badge, [class*="badge"], [data-testid*="badge" i]')).or(page.getByTestId('header-sla-badge')).or(page.getByTestId('customer-badge')).or(page.getByTestId('cart-total-badge')).first();
    await expect(slaTierbadgeElement).toBeVisible();
    const slaTier = await slaTierbadgeElement.innerText();

    // Step 15: In the "WebResource_customGrid" iframe, click the "Update PCF" button
    const frame = page.frameLocator('iframe[name*="WebResource_customGrid" i], iframe[title*="WebResource_customGrid" i], iframe[id*="WebResource_customGrid" i]').first();
    const innerBtn = frame.getByRole('button', { name: 'Update PCF' }).or(frame.locator('button, a, input[type="button"], input[type="submit"], [role="button"]').filter({ hasText: 'Update PCF' })).or(frame.getByText('Update PCF')).first();
    await expect(innerBtn).toBeVisible();
    await innerBtn.click({ force: true });

    // Step 16: Click the "Deactivate" button
    const targetEl_16 = page.getByRole('button', { name: 'Deactivate', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: 'Deactivate' })).or(page.getByRole('button', { name: 'Deactivate' })).or(page.getByRole('link', { name: 'Deactivate', exact: true })).or(page.getByRole('link', { name: 'Deactivate' })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: 'Deactivate' })).or(page.getByText('Deactivate', { exact: true })).first();
    await expect(targetEl_16).toBeVisible();
    await targetEl_16.click({ force: true });

    // Step 17: Verify that the "Confirm Account Deactivation" dialog is visible
    const dialogModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').filter({ hasText: 'Confirm Account Deactivation' }).or(page.getByRole('dialog', { name: 'Confirm Account Deactivation' })).first();
    await expect(dialogModal).toBeVisible({ timeout: 5000 });

    // Step 18: Click the "Cancel" button in the deactivate dialog
    const targetEl_18 = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Cancel\s*$/i }).or(page.getByRole('button', { name: 'Cancel', exact: true })).or(page.getByRole('button', { name: 'Cancel' })).first();
    await expect(targetEl_18).toBeVisible();
    await targetEl_18.click({ force: true });

    // Step 19: Verify that the "Confirm Account Deactivation" dialog is hidden
    const hiddenModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog, #bespoke-modal, #ctl00_MainContent_pnlModalPopup, [id*="pnlModalPopup" i], #jq-dialog').filter({ hasText: 'Confirm Account Deactivation' }).or(page.getByRole('dialog', { name: 'Confirm Account Deactivation' })).first();
    await expect(hiddenModal).toBeHidden({ timeout: 5000 });

    // Step 20: Click the "Save Record" button
    const targetEl_20 = page.getByRole('button', { name: 'Save Record', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Save Record\s*$/i })).or(page.getByRole('link', { name: 'Save Record', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Save Record\s*$/i })).or(page.getByText('Save Record', { exact: true })).first();
    await expect(targetEl_20).toBeVisible();
    await targetEl_20.click({ force: true });

    // Step 21: Verify that "saved successfully" is visible in the status message
    const messageEl = page.locator('#bespoke-status, #ctl00_MainContent_lblStatus, [id*="lblStatus" i], #legacy-out, [data-sonner-toast], #next-toast, [data-radix-toast-announce], #slds-toast, .slds-notify_toast, ui5-toast, [data-testid*="toast" i], [id*="toast" i], [class*="toast" i], [role="alert"], [role="status"], [id*="message" i], [id*="output" i], [class*="output"], [class*="message"], [class*="status"]').filter({ hasText: 'saved successfully' }).or(page.getByText('saved successfully', { exact: false })).first();
    await expect(messageEl).toBeVisible({ timeout: 5000 });
  });
});
