import { test, expect } from '@playwright/test';

test.describe('ASP-9 UpdatePanel & ViewState Postbacks', () => {
  test('ASP-9 UpdatePanel & ViewState Postbacks', async ({ page }) => {
    // Step 1: Navigate to http://127.0.0.1:4088/aspnet
    await page.goto('http://127.0.0.1:4088/aspnet', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('.*' + 'aspnet', 'i'));

    // Step 2: Type "Acme Corp" into the Customer Search input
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

    const searchInputEl = page.locator('#bespoke-search-box, #txtSearch, input[id*="txtSearch" i], [name*="txtSearch" i], input#legacy-search-box').or(page.getByPlaceholder('Customer', { exact: false })).or(page.getByLabel('Customer')).or(page.locator('input[placeholder*="Customer" i]')).or(page.locator('input[cmdk-input=""], [data-slot="command-input"]')).or(page.getByRole('searchbox')).or(page.locator('input[type="search"], input[placeholder*="search" i]')).first();
    await expect(searchInputEl).toBeVisible();
    await searchInputEl.fill('Acme Corp');
    await searchInputEl.press('Enter');

    // Step 3: Select "United Kingdom" from the Country DropDownList
    const selectEl = page.locator('div, section, .form-group').filter({ hasText: 'Country' }).locator('select, [role="combobox"]').or(page.getByLabel('Country')).or(page.locator('select[name*="country" i], .select2-selection select, lightning-combobox[label="Country"] select, select')).first();
    await expect(selectEl).toBeVisible();
    await selectEl.selectOption({ label: 'United Kingdom' }).catch(async () => {
    await selectEl.selectOption('United Kingdom').catch(async () => {
    await selectEl.click({ force: true }).catch(() => {});
    await page.getByRole('option', { name: 'United Kingdom' }).or(page.getByText('United Kingdom', { exact: true })).first().click({ force: true }).catch(() => {});
    });
    });

    // Step 4: Select "Express" from the Shipping Method radio list
    const gridlayoutradiogroupSelect = page.getByLabel('Express');
    await expect(gridlayoutradiogroupSelect).toBeVisible();
    await gridlayoutradiogroupSelect.check({ force: true });
    await expect(gridlayoutradiogroupSelect).toBeChecked();

    // Step 5: Check the "Tax Exemption Verified" checkbox
    const checkboxElement = page.getByLabel('Tax Exemption Verified').or(page.locator('input[type="checkbox"], [role="checkbox"]').filter({ hasText: 'Tax Exemption Verified' })).first();
    await expect(checkboxElement).toBeVisible();
    await checkboxElement.check({ force: true });
    await expect(checkboxElement).toBeChecked();

    // Step 6: Type "Acme" into the customer search input to filter the grid
    const searchInputEl_6 = page.locator('#bespoke-search-box, #txtSearch, input[id*="txtSearch" i], [name*="txtSearch" i], input#legacy-search-box').or(page.getByPlaceholder('customer', { exact: false })).or(page.getByLabel('customer')).or(page.locator('input[placeholder*="customer" i]')).or(page.locator('input[cmdk-input=""], [data-slot="command-input"]')).or(page.getByRole('searchbox')).or(page.locator('input[type="search"], input[placeholder*="search" i]')).first();
    await expect(searchInputEl_6).toBeVisible();
    await searchInputEl_6.fill('Acme');
    await searchInputEl_6.press('Enter');

    // Step 7: Type "2026-12-31" into the Accounting Date input
    const AccountingDateInput = page.locator('#txtDate, [name*="txtDate" i], [id*="txtDate" i], #datepicker-input, input.hasDatepicker, #bespoke-start-date, coral-datepicker input, [class*="datepicker"] input, input[type="date"], input[name*="date" i], input[placeholder*="date" i], input[placeholder*="mm/dd/yyyy"]').or(page.locator('label').filter({ hasText: 'Accounting Date' }).locator('..').locator('input')).or(page.getByLabel('Accounting Date')).or(page.getByPlaceholder('Accounting Date')).first();
    await expect(AccountingDateInput).toBeVisible();
    await AccountingDateInput.fill('2026-12-31');
    await AccountingDateInput.press('Tab').catch(() => {});

    // Step 8: Upload file "invoice_po.pdf" into the file upload control
    const uploadFileInput = page.locator('#bespoke-file-input, #legacy-file-input, #aem-file-input, input[type="file"], .cq-FileUpload input, [data-id*="upload" i], [data-id*="file" i], input[aria-label*="upload" i], input[aria-label*="attach" i]').first();
    await uploadFileInput.setInputFiles({ name: 'invoice_po.pdf', mimeType: 'application/octet-stream', buffer: Buffer.from('test file content') });

    // Step 9: Drag "Order #101 (Acme Corp)" and drop into "Fulfillment Panel"
    const sourceElement = page.getByText('Order #101 (Acme Corp)', { exact: true });
    const targetElement = page.getByText('Fulfillment Panel', { exact: true });
    await expect(sourceElement).toBeVisible();
    await expect(targetElement).toBeVisible();
    await sourceElement.dragTo(targetElement, { force: true });

    // Step 10: Hover over "ℹ️ Help" to display the ASP.NET tooltip panel
    const tooltipTrigger = page.locator('[role="tooltip"], [aria-describedby], [data-tooltip]').filter({ hasText: 'ℹ️ Help' }).or(page.getByText('ℹ️ Help', { exact: false })).first();
    await expect(tooltipTrigger).toBeVisible();
    await tooltipTrigger.hover({ force: true });

    // Step 11: Scroll down to "Customer Record #15: Active" in the transaction stream
    const scrollTarget = page.locator('#spa-scroll-last-row, [class*="scroll"], [style*="overflow-y"], [data-slot="scroll-area"], .slds-scrollable_y, .sapUiScrollCont, .ms-DetailsList-container').filter({ hasText: 'Customer Record #15: Active' }).or(page.getByText('Customer Record #15: Active', { exact: false })).or(page.locator('#spa-scroll-last-row')).or(page.locator('[class*="scroll"], [style*="overflow-y"]')).first();
    await scrollTarget.scrollIntoViewIfNeeded();

    // Step 12: Verify that "Acme Corp" is visible in the GridView table
    const tableCell = page.locator('table#ctl00_MainContent_gvCustomers, table[id*="gv" i], table, [role="grid"], .gridview, .table').locator('tr, td, th, [role="cell"]').filter({ hasText: 'Acme Corp' }).or(page.getByRole('cell', { name: 'Acme Corp' })).or(page.locator('table, [role="grid"]').getByText('Acme Corp')).first();
    await expect(tableCell).toBeVisible({ timeout: 5000 });

    // Step 13: Extract the value of the order digest badge into variable "aspnetDigest"
    const aspnetDigestbadgeElement = page.getByTestId('account-badge').or(page.locator('#spa-account-badge, [data-testid="account-badge"], #ctl00_MainContent_lblOrderDigest, [id*="OrderDigest" i], [id*="digest" i], .aspnet-badge, #legacy-cust-badge, [id*="cust-badge" i], [id*="badge" i], .ui-badge, .badge, [class*="badge"], [data-testid*="badge" i]')).or(page.getByTestId('order-digest-badge')).or(page.getByTestId('customer-badge')).or(page.getByTestId('cart-total-badge')).first();
    await expect(aspnetDigestbadgeElement).toBeVisible();
    const aspnetDigest = await aspnetDigestbadgeElement.innerText();

    // Step 14: In the "Crystal Reports" iframe, click the "Export Report" button
    const frame = page.frameLocator('iframe[name*="Crystal Reports" i], iframe[title*="Crystal Reports" i], iframe[id*="Crystal Reports" i], iframe').first();
    const innerBtn = frame.locator('button, a, input[type="button"]').filter({ hasText: 'Export Report' }).or(frame.getByRole('button', { name: 'Export Report' })).or(frame.getByText('Export Report')).first();
    await expect(innerBtn).toBeVisible();
    await innerBtn.click({ force: true });

    // Step 15: Click the "Open Modal" button
    const targetEl = page.getByRole('button', { name: 'Open Modal' }).or(page.getByRole('link', { name: 'Open Modal' })).or(page.locator('button').filter({ hasText: 'Open Modal' })).or(page.getByText('Open Modal', { exact: false })).first();
    await targetEl.click({ force: true });

    // Step 16: Verify that the "Confirm ASP.NET Action" modal popup is visible
    const dialogModal = page.locator('#bespoke-modal, #ctl00_MainContent_pnlModalPopup, [id*="pnlModalPopup" i], #jq-dialog, .ui-dialog, [role="dialog"], .modal, dialog').filter({ hasText: 'Confirm ASP.NET Action' }).or(page.getByText('Confirm ASP.NET Action')).or(page.locator('#bespoke-modal, #ctl00_MainContent_pnlModalPopup, #jq-dialog, [role="dialog"]')).first();
    await expect(dialogModal).toBeVisible({ timeout: 5000 });

    // Step 17: Click the "Cancel" button in the modal popup
    const targetEl_17 = page.getByRole('button', { name: 'Cancel' }).or(page.getByRole('link', { name: 'Cancel' })).or(page.locator('button').filter({ hasText: 'Cancel' })).or(page.getByText('Cancel', { exact: false })).first();
    await targetEl_17.click({ force: true });

    // Step 18: Verify that the "Confirm ASP.NET Action" modal popup is hidden
    const hiddenModal = page.locator('#bespoke-modal, #ctl00_MainContent_pnlModalPopup, [id*="pnlModalPopup" i], #jq-dialog, .ui-dialog, [role="dialog"], .modal, dialog').filter({ hasText: 'Confirm ASP.NET Action' }).or(page.locator('#bespoke-modal, #ctl00_MainContent_pnlModalPopup, #jq-dialog, .ui-dialog, [role="dialog"]')).first();
    await expect(hiddenModal).toBeHidden({ timeout: 5000 });

    // Step 19: Click the "Execute Postback" button
    const targetEl_19 = page.getByRole('button', { name: 'Execute Postback' }).or(page.getByRole('link', { name: 'Execute Postback' })).or(page.locator('button').filter({ hasText: 'Execute Postback' })).or(page.getByText('Execute Postback', { exact: false })).first();
    await targetEl_19.click({ force: true });

    // Step 20: Verify that "Order Saved via __doPostBack" is visible in the status label
    const messageEl = page.locator('#bespoke-status, #ctl00_MainContent_lblStatus, [id*="lblStatus" i], #legacy-out, [role="alert"], [class*="output"], [class*="message"], [class*="status"]').filter({ hasText: 'Order Saved via __doPostBack' }).or(page.getByText('Order Saved via __doPostBack', { exact: false })).first();
    await expect(messageEl).toBeVisible({ timeout: 5000 });
  });
});
