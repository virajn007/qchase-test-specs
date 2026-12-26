import { test, expect } from '@playwright/test';

test.describe('NXT-7 Hydrated E-Commerce & Server Actions', () => {
  test('NXT-7 Hydrated E-Commerce & Server Actions', async ({ page }) => {
    // Step 1: Navigate to http://127.0.0.1:4088/nextjs
    await page.goto('http://127.0.0.1:4088/nextjs', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('.*' + 'nextjs', 'i'));

    // Step 2: Click the "Complete Checkout" button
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

    const targetEl = page.getByRole('button', { name: 'Complete Checkout', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: 'Complete Checkout' })).or(page.getByRole('button', { name: 'Complete Checkout' })).or(page.getByRole('link', { name: 'Complete Checkout', exact: true })).or(page.getByRole('link', { name: 'Complete Checkout' })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: 'Complete Checkout' })).or(page.getByText('Complete Checkout', { exact: true })).first();
    await expect(targetEl).toBeVisible();
    await targetEl.click({ force: true });

    // Step 3: Type "Deploy project to preview" into the "Type a command..." command input
    const searchInputEl = page.locator('#bespoke-search-box, #txtSearch, input[id*="txtSearch" i], [name*="txtSearch" i], input#legacy-search-box').or(page.getByPlaceholder('Type a command...', { exact: false })).or(page.getByLabel('Type a command...')).or(page.locator('input[placeholder*="Type a command..." i]')).or(page.locator('input[cmdk-input=""], [data-slot="command-input"]')).or(page.getByRole('searchbox')).or(page.locator('input[type="search"], input[placeholder*="search" i]')).first();
    await expect(searchInputEl).toBeVisible();
    await searchInputEl.fill('Deploy project to preview');
    await searchInputEl.press('Enter');

    // Step 4: Click the "North America" region combobox trigger
    const comboboxTrigger = page.getByRole('combobox', { name: 'North America' }).or(page.getByRole('combobox')).or(page.locator('[data-slot="select-trigger"], [role="combobox"]').filter({ hasText: 'North America' })).or(page.getByLabel('North America')).first();
    await expect(comboboxTrigger).toBeVisible();
    await comboboxTrigger.click({ force: true });

    // Step 5: Click the "Monthly" button in the subscription plan group
    const radioOption = page.locator('label').filter({ hasText: 'Monthly' }).or(page.getByRole('radio', { name: 'Monthly' })).or(page.getByLabel('Monthly')).first();
    await expect(radioOption).toBeVisible();
    await radioOption.click({ force: true });

    // Step 6: Click the Radix switch to toggle terms agreement ON
    const switchElement = page.locator('#bespoke-terms-switch').or(page.getByRole('switch')).or(page.locator('[data-slot="switch"], [data-testid="radix-switch"], [role="switch"], button[role="switch"], coral-switch, #aem-cache-switch')).first();
    await expect(switchElement).toBeVisible();
    await switchElement.click({ force: true });

    // Step 7: Type "Edge" into the command palette search input
    const searchInputEl_7 = page.locator('#bespoke-search-box, #txtSearch, input[id*="txtSearch" i], [name*="txtSearch" i], input#legacy-search-box').or(page.getByPlaceholder('command palette', { exact: false })).or(page.getByLabel('command palette')).or(page.locator('input[placeholder*="command palette" i]')).or(page.locator('input[cmdk-input=""], [data-slot="command-input"]')).or(page.getByRole('searchbox')).or(page.locator('input[type="search"], input[placeholder*="search" i]')).first();
    await expect(searchInputEl_7).toBeVisible();
    await searchInputEl_7.fill('Edge');
    await searchInputEl_7.press('Enter');

    // Step 8: Click the "2026-11-23" activation date button
    const targetEl_8 = page.getByRole('button', { name: '2026-11-23', exact: true }).or(page.getByRole('button', { name: '2026-11-23' })).or(page.locator('[data-slot*="date"], button').filter({ hasText: '2026-11-23' })).first();
    await expect(targetEl_8).toBeVisible();
    await targetEl_8.click({ force: true });

    // Step 9: Upload file "next_build_config.json" into the dropzone file input
    const uploadFileInput = page.locator('#bespoke-file-input, #legacy-file-input, #aem-file-input, input[type="file"], .cq-FileUpload input, [data-id*="upload" i], [data-id*="file" i], input[aria-label*="upload" i], input[aria-label*="attach" i]').first();
    await uploadFileInput.setInputFiles({ name: 'next_build_config.json', mimeType: 'application/octet-stream', buffer: Buffer.from('test file content') });

    // Step 10: Drag "Edge Deploy Task" and drop into "Production Target"
    const sourceElement = page.locator('#draggable, [draggable="true"], .drag-box').filter({ hasText: /^\s*Edge Deploy Task\s*$/i }).or(page.getByText('Edge Deploy Task', { exact: false })).locator('visible=true').first();
    const targetElement = page.locator('#droppable, .drop-box, [data-dropzone], .drop-zone, .dropzone, #drop-target, [ondrop]').filter({ hasText: /^\s*Production Target\s*$/i }).or(page.getByText('Production Target', { exact: false })).locator('visible=true').first();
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

    // Step 11: Hover over the "Hover Info" button to display the Radix tooltip
    const tooltipTrigger = page.locator('[role="tooltip"], [aria-describedby], [data-tooltip]').filter({ hasText: 'Hover Info' }).or(page.getByText('Hover Info', { exact: false })).first();
    await expect(tooltipTrigger).toBeVisible();
    await tooltipTrigger.hover({ force: true });

    // Step 12: Scroll down to "Product Item #15: Edge Gateway Build Verified" in the scroll area
    const scrollTarget = page.locator('#spa-scroll-last-row, [class*="scroll"], [style*="overflow-y"], [data-slot="scroll-area"], .slds-scrollable_y, .sapUiScrollCont, .ms-DetailsList-container').filter({ hasText: 'Product Item #15: Edge Gateway Build Verified' }).or(page.getByText('Product Item #15: Edge Gateway Build Verified', { exact: false })).or(page.locator('#spa-scroll-last-row')).or(page.locator('[class*="scroll"], [style*="overflow-y"]')).first();
    await scrollTarget.scrollIntoViewIfNeeded();

    // Step 13: Click the "Select" button on row "SKU-1001"
    const targetEl_13 = page.locator('tr, [data-slot="table-row"]').filter({ hasText: 'SKU-1001' }).locator('button, [data-slot="dropdown-trigger"]').filter({ hasText: 'Select' }).or(page.getByRole('button', { name: 'Select' })).first();
    await expect(targetEl_13).toBeVisible();
    await targetEl_13.click({ force: true });

    // Step 14: Extract the value of the cart total badge into variable "cartTotal"
    const cartTotalbadgeElement = page.getByTestId('account-badge').or(page.locator('#spa-account-badge, [data-testid="account-badge"], #ctl00_MainContent_lblOrderDigest, [id*="OrderDigest" i], [id*="digest" i], .aspnet-badge, #legacy-cust-badge, [id*="cust-badge" i], [id*="badge" i], .ui-badge, .badge, [class*="badge"], [data-testid*="badge" i]')).or(page.getByTestId('cart-total-badge')).or(page.getByTestId('customer-badge')).or(page.getByTestId('cart-total-badge')).first();
    await expect(cartTotalbadgeElement).toBeVisible();
    const cartTotal = await cartTotalbadgeElement.innerText();

    // Step 15: In the "Stripe Elements" iframe, click the "Pay with Card" button
    const frame = page.frameLocator('iframe[name*="Stripe Elements" i], iframe[title*="Stripe Elements" i], iframe[id*="Stripe Elements" i]').first();
    const innerBtn = frame.getByRole('button', { name: 'Pay with Card' }).or(frame.locator('button, a, input[type="button"], input[type="submit"], [role="button"]').filter({ hasText: 'Pay with Card' })).or(frame.getByText('Pay with Card')).first();
    await expect(innerBtn).toBeVisible();
    await innerBtn.click({ force: true });

    // Step 16: Click the "Open Cart Modal" button
    const targetEl_16 = page.getByRole('button', { name: 'Open Cart Modal', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Open Cart Modal\s*$/i })).or(page.getByRole('link', { name: 'Open Cart Modal', exact: true })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: /^\s*Open Cart Modal\s*$/i })).or(page.getByText('Open Cart Modal', { exact: true })).first();
    await expect(targetEl_16).toBeVisible();
    await targetEl_16.click({ force: true });

    // Step 17: Verify that the "Cart Modal" is visible
    const dialogModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').filter({ hasText: 'Cart Modal' }).or(page.getByRole('dialog', { name: 'Cart Modal' })).first();
    await expect(dialogModal).toBeVisible({ timeout: 5000 });

    // Step 18: Click the "Close Modal" button in the cart dialog
    const targetEl_18 = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog').locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: /^\s*Close Modal\s*$/i }).or(page.getByRole('button', { name: 'Close Modal', exact: true })).or(page.getByRole('button', { name: 'Close Modal' })).first();
    await expect(targetEl_18).toBeVisible();
    await targetEl_18.click({ force: true });

    // Step 19: Verify that the "Cart Modal" is hidden
    const hiddenModal = page.locator('.modal, [role="dialog"], .modal-dialog, dialog, .ui-dialog, #bespoke-modal, #ctl00_MainContent_pnlModalPopup, [id*="pnlModalPopup" i], #jq-dialog').filter({ hasText: 'Cart Modal' }).or(page.getByRole('dialog', { name: 'Cart Modal' })).first();
    await expect(hiddenModal).toBeHidden({ timeout: 5000 });

    // Step 20: Verify that the Sonner toast notification is visible
    const messageEl = page.locator('[data-sonner-toast], #next-toast, [data-radix-toast-announce], #slds-toast, .slds-notify_toast, ui5-toast, [data-testid*="toast" i], [id*="toast" i], [class*="toast" i], [role="alert"], [role="status"], #bespoke-status, #ctl00_MainContent_lblStatus, [id*="lblStatus" i], #legacy-out').first();
    await expect(messageEl).toBeVisible({ timeout: 5000 });

    // Step 21: Click the close button on the Sonner toast
    const targetEl_21 = page.locator('.ui-dialog-titlebar-close, button.close, [aria-label*="close" i]').or(page.getByRole('button', { name: 'close' })).or(page.getByText('close')).first();
    await expect(targetEl_21).toBeVisible();
    await targetEl_21.click({ force: true });

    // Step 22: Verify that the Sonner toast notification is hidden
    const hiddenToast = page.locator('[data-sonner-toast], #next-toast, [data-radix-toast-announce], #slds-toast, .slds-notify_toast, ui5-toast, [data-testid*="toast" i], [id*="toast" i], [class*="toast" i], [role="alert"], [role="status"]').first();
    await expect(hiddenToast).toBeHidden({ timeout: 5000 });
  });
});
