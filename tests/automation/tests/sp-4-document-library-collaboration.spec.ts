import { test, expect } from '@playwright/test';

test.describe('SP-4 Document Library & Collaboration', () => {
  test('SP-4 Document Library & Collaboration', async ({ page }) => {
    // Step 1: Navigate to the test environment
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click the "Site Pages" pivot tab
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

    const targetEl = page.getByRole('tab', { name: 'Site Pages' }).or(page.locator('[role="tab"], .tab, [class*="tab"]').filter({ hasText: 'Site Pages' })).or(page.getByText('Site Pages', { exact: false })).first();
    await expect(targetEl).toBeVisible();
    await targetEl.click({ force: true });

    // Step 3: Type "Satya Nadella" into the Assigned To people picker
    const AssignedToInput = page.getByPlaceholder('Assigned To', { exact: false }).or(page.getByLabel('Assigned To', { exact: false })).or(page.locator(`input[id*="AssignedTo" i], textarea[id*="AssignedTo" i], input[name*="AssignedTo" i], textarea[name*="AssignedTo" i], input[placeholder*="Assigned To" i], textarea[placeholder*="Assigned To" i], [aria-label*="Assigned To" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'Assigned To' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(AssignedToInput).toBeVisible();
    await AssignedToInput.fill('Satya Nadella');

    // Step 4: Select "Architecture Plans" from the Category combobox
    const selectEl = page.getByLabel('Category').or(page.locator('div, section, .form-group').filter({ hasText: 'Category' }).last().locator('select, [role="combobox"]')).or(page.locator('div:has-text("Category") + div').locator('select, [role="combobox"]')).or(page.locator('select[name*="category" i], select[id*="category" i], select[data-test*="category" i], .select2-selection select, lightning-combobox[label="Category"] select')).or(page.locator('select').filter({ has: page.locator('option', { hasText: /^\s*Architecture Plans\s*$/i }) })).first();
    await expect(selectEl).toBeVisible();
    await selectEl.selectOption({ label: 'Architecture Plans' }).catch(async () => {
    await selectEl.selectOption('Architecture Plans').catch(async () => {
    await selectEl.click({ force: true }).catch(() => {});
    await page.getByRole('option', { name: 'Architecture Plans' }).or(page.getByText('Architecture Plans', { exact: true })).first().click({ force: true }).catch(() => {});
    });
    });

    // Step 5: Select "Anyone" from the Sharing Level radio group
    const radioOption = page.locator('label').filter({ hasText: 'Anyone' }).or(page.getByRole('radio', { name: 'Anyone' })).or(page.getByLabel('Anyone')).first();
    await expect(radioOption).toBeVisible();
    await radioOption.click({ force: true });

    // Step 6: Click the "Require Approval: OFF" switch to toggle approval ON
    const switchElement = page.locator('#bespoke-terms-switch').or(page.getByRole('switch')).or(page.locator('[data-slot="switch"], [data-testid="radix-switch"], [role="switch"], button[role="switch"], coral-switch, #aem-cache-switch')).first();
    await expect(switchElement).toBeVisible();
    await switchElement.click({ force: true });

    // Step 7: Type "Architecture" into the "Search this library..." search bar
    const searchInputEl = page.locator('#bespoke-search-box, #txtSearch, input[id*="txtSearch" i], [name*="txtSearch" i], input#legacy-search-box').or(page.getByPlaceholder('Search this library...', { exact: false })).or(page.getByLabel('Search this library...')).or(page.locator('input[placeholder*="Search this library..." i]')).or(page.locator('input[cmdk-input=""], [data-slot="command-input"]')).or(page.getByRole('searchbox')).or(page.locator('input[type="search"], input[placeholder*="search" i]')).first();
    await expect(searchInputEl).toBeVisible();
    await searchInputEl.fill('Architecture');
    await searchInputEl.press('Enter');

    // Step 8: Select "2027-01-01" in the Retention Expiry Date picker
    const RetentionExpiryDateInput = page.locator('#txtDate, [name*="txtDate" i], [id*="txtDate" i], #datepicker-input, input.hasDatepicker, #bespoke-start-date, coral-datepicker input, [class*="datepicker"] input, input[type="date"], input[name*="date" i], input[placeholder*="date" i], input[placeholder*="mm/dd/yyyy"]').or(page.locator('label').filter({ hasText: 'Retention Expiry Date' }).locator('..').locator('input')).or(page.getByLabel('Retention Expiry Date')).or(page.getByPlaceholder('Retention Expiry Date')).first();
    await expect(RetentionExpiryDateInput).toBeVisible();
    await RetentionExpiryDateInput.fill('2027-01-01');
    await RetentionExpiryDateInput.press('Tab').catch(() => {});

    // Step 9: Upload file "engineering_spec_v3.pdf" into the "Upload Document" input
    const uploadFileInput = page.locator('#bespoke-file-input, #legacy-file-input, #aem-file-input, input[type="file"], .cq-FileUpload input, [data-id*="upload" i], [data-id*="file" i], input[aria-label*="upload" i], input[aria-label*="attach" i]').first();
    await uploadFileInput.setInputFiles({ name: 'engineering_spec_v3.pdf', mimeType: 'application/octet-stream', buffer: Buffer.from('test file content') });

    // Step 10: Drag "Engineering_Specs.pdf" and drop into "Archive Folder"
    const sourceElement = page.locator('#draggable, [draggable="true"], .drag-box').filter({ hasText: /^\s*Engineering_Specs\.pdf\s*$/i }).or(page.getByText('Engineering_Specs.pdf', { exact: false })).locator('visible=true').first();
    const targetElement = page.locator('#droppable, .drop-box, [data-dropzone], .drop-zone, .dropzone, #drop-target, [ondrop]').filter({ hasText: /^\s*Archive Folder\s*$/i }).or(page.getByText('Archive Folder', { exact: false })).locator('visible=true').first();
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

    // Step 11: Hover over "Satya Nadella" persona trigger to display persona card tooltip
    const tooltipTrigger = page.locator('[role="tooltip"], [aria-describedby], [data-tooltip]').filter({ hasText: 'Satya Nadella' }).or(page.getByText('Satya Nadella', { exact: false })).first();
    await expect(tooltipTrigger).toBeVisible();
    await tooltipTrigger.hover({ force: true });

    // Step 12: Scroll down to "Document #15: Archival Index Complete" in the archival library stream
    const scrollTarget = page.locator('#spa-scroll-last-row, [class*="scroll"], [style*="overflow-y"], [data-slot="scroll-area"], .slds-scrollable_y, .sapUiScrollCont, .ms-DetailsList-container').filter({ hasText: 'Document #15: Archival Index Complete' }).or(page.getByText('Document #15: Archival Index Complete', { exact: false })).or(page.locator('#spa-scroll-last-row')).or(page.locator('[class*="scroll"], [style*="overflow-y"]')).first();
    await scrollTarget.scrollIntoViewIfNeeded();

    // Step 13: Click the context menu button "⋯" on the "Architecture_V2.docx" row
    const targetEl_13 = page.locator('tr, [data-slot="table-row"]').filter({ hasText: 'Architecture_V2.docx' }).locator('button, [data-slot="dropdown-trigger"]').filter({ hasText: '⋯' }).or(page.getByRole('button', { name: '⋯' })).first();
    await expect(targetEl_13).toBeVisible();
    await targetEl_13.click({ timeout: 10000 }).catch(() => targetEl_13.click({ force: true }));

    // Step 14: Extract the value of the library version badge into variable "spfxVersion"
    const spfxVersionbadgeElement = page.getByTestId('account-badge').or(page.locator('#spa-account-badge, [data-testid="account-badge"], #ctl00_MainContent_lblOrderDigest, [id*="OrderDigest" i], [id*="digest" i], .aspnet-badge, #legacy-cust-badge, [id*="cust-badge" i], [id*="badge" i], .ui-badge, .badge, [class*="badge"], [data-testid*="badge" i]')).or(page.getByTestId('library-version-badge')).or(page.getByTestId('customer-badge')).or(page.getByTestId('cart-total-badge')).first();
    await expect(spfxVersionbadgeElement).toBeVisible();
    const spfxVersion = await spfxVersionbadgeElement.innerText();

    // Step 15: In the "Partner WebPart" iframe, click the "Sync WebPart" button
    const frame = page.frameLocator('iframe[name*="Partner WebPart" i], iframe[title*="Partner WebPart" i], iframe[id*="Partner WebPart" i]').first();
    const innerBtn = frame.getByRole('button', { name: 'Sync WebPart' }).or(frame.locator('button, a, input[type="button"], input[type="submit"], [role="button"]').filter({ hasText: 'Sync WebPart' })).or(frame.getByText('Sync WebPart')).first();
    await expect(innerBtn).toBeVisible();
    await innerBtn.click({ force: true });

    // Step 16: Click the "Manage Access" button
    const targetEl_16 = page.getByRole('button', { name: 'Manage Access', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: 'Manage Access' })).or(page.getByRole('button', { name: 'Manage Access' })).or(page.getByRole('link', { name: 'Manage Access', exact: true })).or(page.getByRole('link', { name: 'Manage Access' })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: 'Manage Access' })).or(page.getByText('Manage Access', { exact: true })).first();
    await expect(targetEl_16).toBeVisible();
    await targetEl_16.click({ force: true });

    // Step 17: Verify that the "Share Engineering Team Site" modal is visible
    const dialogModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').filter({ hasText: 'Share Engineering Team Site' }).or(page.getByRole('dialog', { name: 'Share Engineering Team Site' })).first();
    await expect(dialogModal).toBeVisible({ timeout: 5000 });

    // Step 18: Click the "Cancel" button in the share modal
    const targetEl_18 = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Cancel\s*$/i }).or(page.getByRole('button', { name: 'Cancel', exact: true })).or(page.getByRole('button', { name: 'Cancel' })).first();
    await expect(targetEl_18).toBeVisible();
    await targetEl_18.click({ force: true });

    // Step 19: Verify that the "Share Engineering Team Site" modal is hidden
    const hiddenModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog, #bespoke-modal, #ctl00_MainContent_pnlModalPopup, [id*="pnlModalPopup" i], #jq-dialog').filter({ hasText: 'Share Engineering Team Site' }).or(page.getByRole('dialog', { name: 'Share Engineering Team Site' })).first();
    await expect(hiddenModal).toBeHidden({ timeout: 5000 });

    // Step 20: Click the "Upload" button in the command bar
    const targetEl_20 = page.getByRole('button', { name: 'Upload', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: 'Upload' })).or(page.getByRole('button', { name: 'Upload' })).or(page.getByRole('link', { name: 'Upload', exact: true })).or(page.getByRole('link', { name: 'Upload' })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: 'Upload' })).or(page.getByText('Upload', { exact: true })).first();
    await expect(targetEl_20).toBeVisible();
    await targetEl_20.click({ force: true });

    // Step 21: Verify that "Command executed: Upload" is visible in the status message
    const messageEl = page.locator('#bespoke-status, #ctl00_MainContent_lblStatus, [id*="lblStatus" i], #legacy-out, [data-sonner-toast], #next-toast, [data-radix-toast-announce], #slds-toast, .slds-notify_toast, ui5-toast, [data-testid*="toast" i], [id*="toast" i], [class*="toast" i], [role="alert"], [role="status"], [id*="message" i], [id*="output" i], [class*="output"], [class*="message"], [class*="status"]').filter({ hasText: 'Command executed: Upload' }).or(page.getByText('Command executed: Upload', { exact: false })).first();
    await expect(messageEl).toBeVisible({ timeout: 5000 });
  });
});
