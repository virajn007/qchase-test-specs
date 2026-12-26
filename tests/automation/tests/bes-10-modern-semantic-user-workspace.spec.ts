import { test, expect } from '@playwright/test';

test.describe('BES-10 Modern Semantic User Workspace', () => {
  test('BES-10 Modern Semantic User Workspace', async ({ page }) => {
    // Step 1: Navigate to http://127.0.0.1:4088/bespoke
    await page.goto('http://127.0.0.1:4088/bespoke', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('.*' + 'bespoke', 'i'));

    // Step 2: Type "Ada Lovelace" into the Full Name input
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

    const FullNameInput = page.locator('#full-name, [data-testid="fullname-input"]').or(page.getByPlaceholder('Full Name')).or(page.getByLabel('Full Name')).or(page.locator(`input[placeholder*="Full Name" i], input[name*="Full Name" i], [data-id*="Full Name" i], [aria-label*="Full Name" i]`)).first();
    await expect(FullNameInput).toBeVisible();
    await FullNameInput.fill('Ada Lovelace');

    // Step 3: Select "Product Manager" from the Role combobox
    const selectEl = page.locator('div, section, .form-group').filter({ hasText: 'Role' }).locator('select, [role="combobox"]').or(page.getByLabel('Role')).or(page.locator('select[name*="role" i], .select2-selection select, lightning-combobox[label="Role"] select, select')).first();
    await expect(selectEl).toBeVisible();
    await selectEl.selectOption({ label: 'Product Manager' }).catch(async () => {
    await selectEl.selectOption('Product Manager').catch(async () => {
    await selectEl.click({ force: true }).catch(() => {});
    await page.getByRole('option', { name: 'Product Manager' }).or(page.getByText('Product Manager', { exact: true })).first().click({ force: true }).catch(() => {});
    });
    });

    // Step 4: Select "Developer" from the Account Plan radio group
    const gridlayoutradiogroupSelect = page.getByLabel('Developer');
    await expect(gridlayoutradiogroupSelect).toBeVisible();
    await gridlayoutradiogroupSelect.check({ force: true });
    await expect(gridlayoutradiogroupSelect).toBeChecked();

    // Step 5: Click the "Terms Accepted: NO" switch to toggle terms ON
    const switchElement = page.locator('#bespoke-terms-switch').or(page.getByRole('switch')).or(page.locator('[data-slot="switch"], [data-testid="radix-switch"], [role="switch"], button[role="switch"], coral-switch, #aem-cache-switch')).first();
    await expect(switchElement).toBeVisible();
    await switchElement.click({ force: true });

    // Step 6: Type "Ada" into the "Filter active users..." search bar
    const searchInputEl = page.locator('#bespoke-search-box, #txtSearch, input[id*="txtSearch" i], [name*="txtSearch" i], input#legacy-search-box').or(page.getByPlaceholder('Filter active users...', { exact: false })).or(page.getByLabel('Filter active users...')).or(page.locator('input[placeholder*="Filter active users..." i]')).or(page.locator('input[cmdk-input=""], [data-slot="command-input"]')).or(page.getByRole('searchbox')).or(page.locator('input[type="search"], input[placeholder*="search" i]')).first();
    await expect(searchInputEl).toBeVisible();
    await searchInputEl.fill('Ada');
    await searchInputEl.press('Enter');

    // Step 7: Select "2026-12-01" in the Start Date picker
    const StartDateInput = page.locator('#txtDate, [name*="txtDate" i], [id*="txtDate" i], #datepicker-input, input.hasDatepicker, #bespoke-start-date, coral-datepicker input, [class*="datepicker"] input, input[type="date"], input[name*="date" i], input[placeholder*="date" i], input[placeholder*="mm/dd/yyyy"]').or(page.locator('label').filter({ hasText: 'Start Date' }).locator('..').locator('input')).or(page.getByLabel('Start Date')).or(page.getByPlaceholder('Start Date')).first();
    await expect(StartDateInput).toBeVisible();
    await StartDateInput.fill('2026-12-01');
    await StartDateInput.press('Tab').catch(() => {});

    // Step 8: Upload file "resume_curriculum.pdf" into the resume upload input
    const uploadFileInput = page.locator('#bespoke-file-input, #legacy-file-input, #aem-file-input, input[type="file"], .cq-FileUpload input, [data-id*="upload" i], [data-id*="file" i], input[aria-label*="upload" i], input[aria-label*="attach" i]').first();
    await uploadFileInput.setInputFiles({ name: 'resume_curriculum.pdf', mimeType: 'application/octet-stream', buffer: Buffer.from('test file content') });

    // Step 9: Drag "User Task #505" and drop into "Completed Pool"
    const sourceElement = page.getByText('User Task #505', { exact: true });
    const targetElement = page.getByText('Completed Pool', { exact: true });
    await expect(sourceElement).toBeVisible();
    await expect(targetElement).toBeVisible();
    await sourceElement.dragTo(targetElement, { force: true });

    // Step 10: Hover over "ℹ️ Role Info" to display the role tooltip
    const tooltipTrigger = page.locator('[role="tooltip"], [aria-describedby], [data-tooltip]').filter({ hasText: 'ℹ️ Role Info' }).or(page.getByText('ℹ️ Role Info', { exact: false })).first();
    await expect(tooltipTrigger).toBeVisible();
    await tooltipTrigger.hover({ force: true });

    // Step 11: Scroll down to "Team Member #15: Security Lead Verified" in the audit stream
    const scrollTarget = page.locator('#spa-scroll-last-row, [class*="scroll"], [style*="overflow-y"], [data-slot="scroll-area"], .slds-scrollable_y, .sapUiScrollCont, .ms-DetailsList-container').filter({ hasText: 'Team Member #15: Security Lead Verified' }).or(page.getByText('Team Member #15: Security Lead Verified', { exact: false })).or(page.locator('#spa-scroll-last-row')).or(page.locator('[class*="scroll"], [style*="overflow-y"]')).first();
    await scrollTarget.scrollIntoViewIfNeeded();

    // Step 12: Click the "Inspect" button on the "Ada Lovelace" row
    const targetEl = page.locator('tr, [data-slot="table-row"]').filter({ hasText: 'Ada Lovelace' }).locator('button, [data-slot="dropdown-trigger"]').filter({ hasText: 'Inspect' }).or(page.getByRole('button', { name: 'Inspect' })).first();
    await targetEl.click({ force: true });

    // Step 13: Extract the value of the account badge into variable "userBadge"
    const userBadgebadgeElement = page.getByTestId('account-badge').or(page.locator('#spa-account-badge, [data-testid="account-badge"], #ctl00_MainContent_lblOrderDigest, [id*="OrderDigest" i], [id*="digest" i], .aspnet-badge, #legacy-cust-badge, [id*="cust-badge" i], [id*="badge" i], .ui-badge, .badge, [class*="badge"], [data-testid*="badge" i]')).or(page.getByTestId('account-badge')).or(page.getByTestId('customer-badge')).or(page.getByTestId('cart-total-badge')).first();
    await expect(userBadgebadgeElement).toBeVisible();
    const userBadge = await userBadgebadgeElement.innerText();

    // Step 14: In the "Bespoke Widget" iframe, click the "Refresh Widget" button
    const frame = page.frameLocator('iframe[name*="Bespoke Widget" i], iframe[title*="Bespoke Widget" i], iframe[id*="Bespoke Widget" i], iframe').first();
    const innerBtn = frame.locator('button, a, input[type="button"]').filter({ hasText: 'Refresh Widget' }).or(frame.getByRole('button', { name: 'Refresh Widget' })).or(frame.getByText('Refresh Widget')).first();
    await expect(innerBtn).toBeVisible();
    await innerBtn.click({ force: true });

    // Step 15: Click the "Open Verification Dialog" button
    const targetEl_15 = page.getByRole('button', { name: 'Open Verification Dialog' }).or(page.getByRole('link', { name: 'Open Verification Dialog' })).or(page.locator('button').filter({ hasText: 'Open Verification Dialog' })).or(page.getByText('Open Verification Dialog', { exact: false })).first();
    await targetEl_15.click({ force: true });

    // Step 16: Verify that the "Verify Profile Permissions" dialog is visible
    const dialogModal = page.locator('#bespoke-modal, #ctl00_MainContent_pnlModalPopup, [id*="pnlModalPopup" i], #jq-dialog, .ui-dialog, [role="dialog"], .modal, dialog').filter({ hasText: 'Verify Profile Permissions' }).or(page.getByText('Verify Profile Permissions')).or(page.locator('#bespoke-modal, #ctl00_MainContent_pnlModalPopup, #jq-dialog, [role="dialog"]')).first();
    await expect(dialogModal).toBeVisible({ timeout: 5000 });

    // Step 17: Click the "Cancel" button in the verification dialog
    const targetEl_17 = page.getByRole('button', { name: 'Cancel' }).or(page.getByRole('link', { name: 'Cancel' })).or(page.locator('button').filter({ hasText: 'Cancel' })).or(page.getByText('Cancel', { exact: false })).first();
    await targetEl_17.click({ force: true });

    // Step 18: Verify that the "Verify Profile Permissions" dialog is hidden
    const hiddenModal = page.locator('#bespoke-modal, #ctl00_MainContent_pnlModalPopup, [id*="pnlModalPopup" i], #jq-dialog, .ui-dialog, [role="dialog"], .modal, dialog').filter({ hasText: 'Verify Profile Permissions' }).or(page.locator('#bespoke-modal, #ctl00_MainContent_pnlModalPopup, #jq-dialog, .ui-dialog, [role="dialog"]')).first();
    await expect(hiddenModal).toBeHidden({ timeout: 5000 });

    // Step 19: Click the "Register" button
    const targetEl_19 = page.getByRole('button', { name: 'Register' }).or(page.getByRole('link', { name: 'Register' })).or(page.locator('button').filter({ hasText: 'Register' })).or(page.getByText('Register', { exact: false })).first();
    await targetEl_19.click({ force: true });

    // Step 20: Verify that "User Registration Successful!" is visible in the status message
    const messageEl = page.locator('#bespoke-status, #ctl00_MainContent_lblStatus, [id*="lblStatus" i], #legacy-out, [role="alert"], [class*="output"], [class*="message"], [class*="status"]').filter({ hasText: 'User Registration Successful!' }).or(page.getByText('User Registration Successful!', { exact: false })).first();
    await expect(messageEl).toBeVisible({ timeout: 5000 });
  });
});
