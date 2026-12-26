import { test, expect } from '@playwright/test';

test.describe('AEM-6 DAM Asset & Authoring Overlay', () => {
  test('AEM-6 DAM Asset & Authoring Overlay', async ({ page }) => {
    // Step 1: Navigate to the test environment
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click the "Configure Component" button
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

    const targetEl = page.getByRole('button', { name: 'Configure Component', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: 'Configure Component' })).or(page.getByRole('button', { name: 'Configure Component' })).or(page.getByRole('link', { name: 'Configure Component', exact: true })).or(page.getByRole('link', { name: 'Configure Component' })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: 'Configure Component' })).or(page.getByText('Configure Component', { exact: true })).first();
    await expect(targetEl).toBeVisible();
    await targetEl.click({ force: true });

    // Step 3: Verify that the "Configure Hero Banner" dialog is visible
    const dialogModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').filter({ hasText: 'Configure Hero Banner' }).or(page.getByRole('dialog', { name: 'Configure Hero Banner' })).first();
    await expect(dialogModal).toBeVisible({ timeout: 5000 });

    // Step 4: Click the "Save & Close" button in the dialog
    const targetEl_4 = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Save & Close\s*$/i }).or(page.getByRole('button', { name: 'Save & Close', exact: true })).or(page.getByRole('button', { name: 'Save & Close' })).first();
    await expect(targetEl_4).toBeVisible();
    await targetEl_4.click({ force: true });

    // Step 5: Verify that the "Configure Hero Banner" dialog is hidden
    const hiddenModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog, #bespoke-modal, #ctl00_MainContent_pnlModalPopup, [id*="pnlModalPopup" i], #jq-dialog').filter({ hasText: 'Configure Hero Banner' }).or(page.getByRole('dialog', { name: 'Configure Hero Banner' })).first();
    await expect(hiddenModal).toBeHidden({ timeout: 5000 });

    // Step 6: Type "/content/dam/qchase/banner.png" into the Asset Pathfield input
    const AssetPathfieldInput = page.getByPlaceholder('Asset Pathfield', { exact: false }).or(page.getByLabel('Asset Pathfield', { exact: false })).or(page.locator(`input[id*="AssetPathfield" i], textarea[id*="AssetPathfield" i], input[name*="AssetPathfield" i], textarea[name*="AssetPathfield" i], input[placeholder*="Asset Pathfield" i], textarea[placeholder*="Asset Pathfield" i], [aria-label*="Asset Pathfield" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'Asset Pathfield' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(AssetPathfieldInput).toBeVisible();
    await AssetPathfieldInput.fill('/content/dam/qchase/banner.png');

    // Step 7: Select "Dark Mode" from the Theme Variant dropdown
    const selectEl = page.getByLabel('Theme Variant').or(page.locator('div, section, .form-group').filter({ hasText: 'Theme Variant' }).last().locator('select, [role="combobox"]')).or(page.locator('div:has-text("Theme Variant") + div').locator('select, [role="combobox"]')).or(page.locator('select[name*="theme_variant" i], select[id*="theme_variant" i], select[data-test*="theme-variant" i], .select2-selection select, lightning-combobox[label="Theme Variant"] select')).or(page.locator('select').filter({ has: page.locator('option', { hasText: /^\s*Dark Mode\s*$/i }) })).first();
    await expect(selectEl).toBeVisible();
    await selectEl.selectOption({ label: 'Dark Mode' }).catch(async () => {
    await selectEl.selectOption('Dark Mode').catch(async () => {
    await selectEl.click({ force: true }).catch(() => {});
    await page.getByRole('option', { name: 'Dark Mode' }).or(page.getByText('Dark Mode', { exact: true })).first().click({ force: true }).catch(() => {});
    });
    });

    // Step 8: Select "2-Col" from the Grid Layout radio group
    const radioOption = page.locator('label').filter({ hasText: '2-Col' }).or(page.getByRole('radio', { name: '2-Col' })).or(page.getByLabel('2-Col')).first();
    await expect(radioOption).toBeVisible();
    await radioOption.click({ force: true });

    // Step 9: Click the "CDN Cache: OFF" switch to toggle cache ON
    const switchElement = page.locator('#bespoke-terms-switch').or(page.getByRole('switch')).or(page.locator('[data-slot="switch"], [data-testid="radix-switch"], [role="switch"], button[role="switch"], coral-switch, #aem-cache-switch')).first();
    await expect(switchElement).toBeVisible();
    await switchElement.click({ force: true });

    // Step 10: Type "hero" into the "Search DAM assets..." search bar
    const searchInputEl = page.locator('#bespoke-search-box, #txtSearch, input[id*="txtSearch" i], [name*="txtSearch" i], input#legacy-search-box').or(page.getByPlaceholder('Search DAM assets...', { exact: false })).or(page.getByLabel('Search DAM assets...')).or(page.locator('input[placeholder*="Search DAM assets..." i]')).or(page.locator('input[cmdk-input=""], [data-slot="command-input"]')).or(page.getByRole('searchbox')).or(page.locator('input[type="search"], input[placeholder*="search" i]')).first();
    await expect(searchInputEl).toBeVisible();
    await searchInputEl.fill('hero');
    await searchInputEl.press('Enter');

    // Step 11: Select "2026-12-25" in the Publish Date picker
    const PublishDateInput = page.locator('#txtDate, [name*="txtDate" i], [id*="txtDate" i], #datepicker-input, input.hasDatepicker, #bespoke-start-date, coral-datepicker input, [class*="datepicker"] input, input[type="date"], input[name*="date" i], input[placeholder*="date" i], input[placeholder*="mm/dd/yyyy"]').or(page.locator('label').filter({ hasText: 'Publish Date' }).locator('..').locator('input')).or(page.getByLabel('Publish Date')).or(page.getByPlaceholder('Publish Date')).first();
    await expect(PublishDateInput).toBeVisible();
    await PublishDateInput.fill('2026-12-25');
    await PublishDateInput.press('Tab').catch(() => {});

    // Step 12: Upload file "hero_brand_asset.png" into the asset upload input
    const uploadFileInput = page.locator('#bespoke-file-input, #legacy-file-input, #aem-file-input, input[type="file"], .cq-FileUpload input, [data-id*="upload" i], [data-id*="file" i], input[aria-label*="upload" i], input[aria-label*="attach" i]').first();
    await uploadFileInput.setInputFiles({ name: 'hero_brand_asset.png', mimeType: 'application/octet-stream', buffer: Buffer.from('test file content') });

    // Step 13: Drag "Hero Banner Component" and drop into "Responsive Layout Container"
    const sourceElement = page.locator('#draggable, [draggable="true"], .drag-box').filter({ hasText: /^\s*Hero Banner Component\s*$/i }).or(page.getByText('Hero Banner Component', { exact: false })).locator('visible=true').first();
    const targetElement = page.locator('#droppable, .drop-box, [data-dropzone], .drop-zone, .dropzone, #drop-target, [ondrop]').filter({ hasText: /^\s*Responsive Layout Container\s*$/i }).or(page.getByText('Responsive Layout Container', { exact: false })).locator('visible=true').first();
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

    // Step 14: Hover over "❓ AEM Guide" to display the Coral tooltip
    const tooltipTrigger = page.locator('[role="tooltip"], [aria-describedby], [data-tooltip]').filter({ hasText: '❓ AEM Guide' }).or(page.getByText('❓ AEM Guide', { exact: false })).first();
    await expect(tooltipTrigger).toBeVisible();
    await tooltipTrigger.hover({ force: true });

    // Step 15: Scroll down to "DAM Asset #15: Footer Logo Verified" in the asset rail
    const scrollTarget = page.locator('#spa-scroll-last-row, [class*="scroll"], [style*="overflow-y"], [data-slot="scroll-area"], .slds-scrollable_y, .sapUiScrollCont, .ms-DetailsList-container').filter({ hasText: 'DAM Asset #15: Footer Logo Verified' }).or(page.getByText('DAM Asset #15: Footer Logo Verified', { exact: false })).or(page.locator('#spa-scroll-last-row')).or(page.locator('[class*="scroll"], [style*="overflow-y"]')).first();
    await scrollTarget.scrollIntoViewIfNeeded();

    // Step 16: Click the "Inspect" button on row "hero.jpg"
    const targetEl_16 = page.locator('tr, [data-slot="table-row"]').filter({ hasText: 'hero.jpg' }).locator('button, [data-slot="dropdown-trigger"]').filter({ hasText: 'Inspect' }).or(page.getByRole('button', { name: 'Inspect' })).first();
    await expect(targetEl_16).toBeVisible();
    await targetEl_16.click({ force: true });

    // Step 17: Extract the value of the tag badge into variable "aemTag"
    const aemTagbadgeElement = page.getByTestId('account-badge').or(page.locator('#spa-account-badge, [data-testid="account-badge"], #ctl00_MainContent_lblOrderDigest, [id*="OrderDigest" i], [id*="digest" i], .aspnet-badge, #legacy-cust-badge, [id*="cust-badge" i], [id*="badge" i], .ui-badge, .badge, [class*="badge"], [data-testid*="badge" i]')).or(page.getByTestId('tag-badge')).or(page.getByTestId('customer-badge')).or(page.getByTestId('cart-total-badge')).first();
    await expect(aemTagbadgeElement).toBeVisible();
    const aemTag = await aemTagbadgeElement.innerText();

    // Step 18: In the "Content Preview" iframe, click the "Hero CTA Button"
    const frame = page.frameLocator('iframe[name*="Content Preview" i], iframe[title*="Content Preview" i], iframe[id*="Content Preview" i]').first();
    const innerBtn = frame.getByRole('button', { name: 'Hero CTA Button' }).or(frame.locator('button, a, input[type="button"], input[type="submit"], [role="button"]').filter({ hasText: 'Hero CTA Button' })).or(frame.getByText('Hero CTA Button')).first();
    await expect(innerBtn).toBeVisible();
    await innerBtn.click({ force: true });

    // Step 19: Verify that the "AEM Page Published to Production CDN" alert is visible
    const messageEl = page.locator('#bespoke-status, #ctl00_MainContent_lblStatus, [id*="lblStatus" i], #legacy-out, [data-sonner-toast], #next-toast, [data-radix-toast-announce], #slds-toast, .slds-notify_toast, ui5-toast, [data-testid*="toast" i], [id*="toast" i], [class*="toast" i], [role="alert"], [role="status"], [id*="message" i], [id*="output" i], [class*="output"], [class*="message"], [class*="status"]').filter({ hasText: 'AEM Page Published to Production CDN' }).or(page.getByText('AEM Page Published to Production CDN', { exact: false })).first();
    await expect(messageEl).toBeVisible({ timeout: 5000 });

    // Step 20: Click the close button on the publish alert
    const targetEl_20 = page.locator('.ui-dialog-titlebar-close, button.close, [aria-label*="close" i]').or(page.getByRole('button', { name: 'close' })).or(page.getByText('close')).first();
    await expect(targetEl_20).toBeVisible();
    await targetEl_20.click({ force: true });

    // Step 21: Verify that the "AEM Page Published to Production CDN" alert is hidden
    const hiddenElement = page.locator(':has-text("AEM Page Published to Production CDN")').first();
    await expect(hiddenElement).toBeHidden({ timeout: 5000 });
  });
});
