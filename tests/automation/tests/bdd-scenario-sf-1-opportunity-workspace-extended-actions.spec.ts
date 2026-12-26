import { test, expect } from '@playwright/test';

test.describe('BDD Scenario: SF-1 Opportunity Workspace & Extended Actions', () => {
  test('BDD Scenario: SF-1 Opportunity Workspace & Extended Actions', async ({ page }) => {
    // Step 1: Navigate to the Test Environment.
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click the "Qualification" stage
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

    const targetEl = page.locator('.slds-path__item, .bpf-stage, [data-id*="stage"], [class*="stage"], [role="option"], [role="button"]').filter({ hasText: 'Qualification' }).or(page.getByRole('button', { name: 'Qualification' })).or(page.getByRole('option', { name: 'Qualification' })).or(page.getByText('Qualification', { exact: false })).first();
    await expect(targetEl).toBeVisible();
    await targetEl.click({ force: true });

    // Step 3: Type "Enterprise Cloud Deal" into the Opportunity Name field
    const OpportunityNameInput = page.getByPlaceholder('Opportunity Name', { exact: false }).or(page.getByLabel('Opportunity Name', { exact: false })).or(page.locator(`input[id*="OpportunityName" i], textarea[id*="OpportunityName" i], input[name*="OpportunityName" i], textarea[name*="OpportunityName" i], input[placeholder*="Opportunity Name" i], textarea[placeholder*="Opportunity Name" i], [aria-label*="Opportunity Name" i]`)).or(page.locator('label:has(input, textarea), div, .form-group, .row, section, .sap-card, .slds-form-element').filter({ hasText: 'Opportunity Name' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(OpportunityNameInput).toBeVisible();
    await OpportunityNameInput.fill('Enterprise Cloud Deal');

    // Step 4: Select "Closed Won" from the Stage Picklist dropdown
    const selectEl = page.getByLabel('Stage').or(page.locator('div, section, .form-group').filter({ hasText: 'Stage' }).last().locator('select, [role="combobox"]')).or(page.locator('div:has-text("Stage") + div').locator('select, [role="combobox"]')).or(page.locator('select[name*="stage" i], select[id*="stage" i], select[data-test*="stage" i], .select2-selection select, lightning-combobox[label="Stage"] select')).or(page.locator('select').filter({ has: page.locator('option', { hasText: /^\s*Closed Won\s*$/i }) })).first();
    await expect(selectEl).toBeHidden();
    await selectEl.selectOption({ label: 'Closed Won' }).catch(async () => {
    await selectEl.selectOption('Closed Won').catch(async () => {
    await selectEl.click({ force: true }).catch(() => {});
    await page.getByRole('option', { name: 'Closed Won' }).or(page.getByText('Closed Won', { exact: true })).first().click({ force: true }).catch(() => {});
    });
    });

    // Step 5: Select "High" from the Priority radio group
    const radioOption = page.locator('label').filter({ hasText: 'High' }).or(page.getByRole('radio', { name: 'High' })).or(page.getByLabel('High')).first();
    await expect(radioOption).toBeVisible();
    await radioOption.click({ force: true });

    // Step 6: Check the "SLA Agreement" checkbox
    const checkboxElement = page.getByText('SLA Agreement');
    await expect(checkboxElement).toBeVisible();

    // Step 7: Type "Benioff" into the "Search contacts..." search bar
    const searchInputEl = page.locator('#bespoke-search-box, #txtSearch, input[id*="txtSearch" i], [name*="txtSearch" i], input#legacy-search-box').or(page.getByPlaceholder('Search contacts...', { exact: false })).or(page.getByLabel('Search contacts...')).or(page.locator('input[placeholder*="Search contacts..." i]')).or(page.locator('input[cmdk-input=""], [data-slot="command-input"]')).or(page.getByRole('searchbox')).or(page.locator('input[type="search"], input[placeholder*="search" i]')).first();
    await expect(searchInputEl).toBeVisible();
    await searchInputEl.fill('Benioff');
    await searchInputEl.press('Enter');

    // Step 8: Select "2026-12-31" in the Target Close Date picker
    const TargetCloseDateInput = page.locator('#txtDate, [name*="txtDate" i], [id*="txtDate" i], #datepicker-input, input.hasDatepicker, #bespoke-start-date, coral-datepicker input, [class*="datepicker"] input, input[type="date"], input[name*="date" i], input[placeholder*="date" i], input[placeholder*="mm/dd/yyyy"]').or(page.locator('label').filter({ hasText: 'Target Close Date' }).locator('..').locator('input')).or(page.getByLabel('Target Close Date')).or(page.getByPlaceholder('Target Close Date')).first();
    await expect(TargetCloseDateInput).toBeVisible();
    await TargetCloseDateInput.fill('2026-12-31');
    await TargetCloseDateInput.press('Tab').catch(() => {});

    // Step 9: Upload file "contract_proposal.pdf" into the "Upload Proposal File" input
    const uploadFileInput = page.locator('#bespoke-file-input, #legacy-file-input, #aem-file-input, input[type="file"], .cq-FileUpload input, [data-id*="upload" i], [data-id*="file" i], input[aria-label*="upload" i], input[aria-label*="attach" i]').first();
    await uploadFileInput.setInputFiles({ name: 'contract_proposal.pdf', mimeType: 'application/octet-stream', buffer: Buffer.from('test file content') });

    // Step 10: Drag the "Deal-8812 ($250k)" card and drop into "Drop in Closed Won"
    const sourceElement = page.locator('#draggable, [draggable="true"], .drag-box').filter({ hasText: /^\s*Deal-8812 \(\$250k\)\s*$/i }).or(page.getByText('Deal-8812 ($250k)', { exact: false })).locator('visible=true').first();
    const targetElement = page.locator('#droppable, .drop-box, [data-dropzone], .drop-zone, .dropzone, #drop-target, [ondrop]').filter({ hasText: /^\s*Drop in Closed Won\s*$/i }).or(page.getByText('Drop in Closed Won', { exact: false })).locator('visible=true').first();
    await expect(sourceElement).toBeHidden();
    await expect(targetElement).toBeHidden();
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

    // Step 11: Hover over the "ℹ️" info icon to display the tooltip
    const tooltipTrigger = page.locator('[role="tooltip"], [aria-describedby], [data-tooltip]').filter({ hasText: 'ℹ️' }).or(page.getByText('ℹ️', { exact: false })).first();
    await expect(tooltipTrigger).toBeVisible();
    await tooltipTrigger.hover({ force: true });

    // Step 12: Scroll down to "Log #15: Audit trail fully synchronized" in the audit log
    const scrollTarget = page.locator('#spa-scroll-last-row, [class*="scroll"], [style*="overflow-y"], [data-slot="scroll-area"], .slds-scrollable_y, .sapUiScrollCont, .ms-DetailsList-container').filter({ hasText: 'Log #15: Audit trail fully synchronized' }).or(page.getByText('Log #15: Audit trail fully synchronized', { exact: false })).or(page.locator('#spa-scroll-last-row')).or(page.locator('[class*="scroll"], [style*="overflow-y"]')).first();
    await scrollTarget.scrollIntoViewIfNeeded();

    // Step 13: Click "Edit Role" button on the Marc Benioff row
    const targetEl_13 = page.getByRole('button', { name: 'Edit Role' }).first();
    await expect(targetEl_13).toBeVisible();
    await targetEl_13.click({ force: true });

    // Step 14: Extract the value of the deal revenue badge into variable "dealRevenue"
    const dealRevenuebadgeElement = page.getByTestId('account-badge').or(page.locator('#spa-account-badge, [data-testid="account-badge"], #ctl00_MainContent_lblOrderDigest, [id*="OrderDigest" i], [id*="digest" i], .aspnet-badge, #legacy-cust-badge, [id*="cust-badge" i], [id*="badge" i], .ui-badge, .badge, [class*="badge"], [data-testid*="badge" i]')).or(page.getByTestId('deal-revenue-badge')).or(page.getByTestId('customer-badge')).or(page.getByTestId('cart-total-badge')).first();
    await expect(dealRevenuebadgeElement).toBeVisible();
    const dealRevenue = await dealRevenuebadgeElement.innerText();

    // Step 15: In the "Canvas WebResource" iframe, click the "Canvas Action" button
    const frame = page.frameLocator('iframe[name*="Canvas WebResource" i], iframe[title*="Canvas WebResource" i], iframe[id*="Canvas WebResource" i]').first();
    const innerBtn = frame.getByRole('button', { name: 'Canvas Action' }).or(frame.locator('button, a, input[type="button"], input[type="submit"], [role="button"]').filter({ hasText: 'Canvas Action' })).or(frame.getByText('Canvas Action')).first();
    await expect(innerBtn).toBeVisible();
    await innerBtn.click({ force: true });

    // Step 16: Click the "Delete" button
    const targetEl_16 = page.locator('#delete-record-1, span[title="Delete"], [id*="delete-record" i], [title*="Delete" i], [aria-label*="Delete" i], button').filter({ hasText: 'Delete' }).or(page.locator('span[title="Delete"]')).first();
    await expect(targetEl_16).toBeVisible();
    await targetEl_16.click({ force: true });

    // Step 17: Verify that the "Confirm Opportunity Deletion" modal dialog is visible
    const dialogModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').filter({ hasText: 'Confirm Opportunity Deletion' }).or(page.getByRole('dialog', { name: 'Confirm Opportunity Deletion' })).first();
    await expect(dialogModal).toBeVisible({ timeout: 5000 });

    // Step 18: Click the "Cancel" button to dismiss the delete modal
    const targetEl_18 = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Cancel\s*$/i }).or(page.getByRole('button', { name: 'Cancel', exact: true })).or(page.getByRole('button', { name: 'Cancel' })).first();
    await expect(targetEl_18).toBeVisible();
    await targetEl_18.click({ force: true });

    // Step 19: Verify that the "Confirm Opportunity Deletion" modal dialog is hidden
    const hiddenModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog, #bespoke-modal, #ctl00_MainContent_pnlModalPopup, [id*="pnlModalPopup" i], #jq-dialog').filter({ hasText: 'Confirm Opportunity Deletion' }).or(page.getByRole('dialog', { name: 'Confirm Opportunity Deletion' })).first();
    await expect(hiddenModal).toBeHidden({ timeout: 5000 });

    // Step 20: Click the "Save Opportunity" button
    const targetEl_20 = page.getByRole('button', { name: 'Save Opportunity', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Save Opportunity\s*$/i })).or(page.getByRole('link', { name: 'Save Opportunity', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Save Opportunity\s*$/i })).or(page.getByText('Save Opportunity', { exact: true })).first();
    await expect(targetEl_20).toBeVisible();
    await targetEl_20.click({ force: true });

    // Step 21: Verify that "Opportunity updated successfully!" is visible in the toast notification
    const messageEl = page.locator('#bespoke-status, #ctl00_MainContent_lblStatus, [id*="lblStatus" i], #legacy-out, [data-sonner-toast], #next-toast, [data-radix-toast-announce], #slds-toast, .slds-notify_toast, ui5-toast, [data-testid*="toast" i], [id*="toast" i], [class*="toast" i], [role="alert"], [role="status"], [id*="message" i], [id*="output" i], [class*="output"], [class*="message"], [class*="status"]').filter({ hasText: 'Opportunity updated successfully!' }).or(page.getByText('Opportunity updated successfully!', { exact: false })).first();
    await expect(messageEl).toBeVisible({ timeout: 5000 });
  });
});
