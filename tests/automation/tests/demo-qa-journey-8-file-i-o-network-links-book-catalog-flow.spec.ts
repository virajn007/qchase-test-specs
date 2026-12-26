import { test, expect } from '@playwright/test';

test.describe('DemoQA: Journey 8: File I/O, Network Links & Book Catalog Flow', () => {
  test('DemoQA: Journey 8: File I/O, Network Links & Book Catalog Flow', async ({ page }) => {
    // Step 1: Navigate to the test environment
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

    // Step 2: Click on the 'Elements' card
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

    const targetEl = page.locator('.header-wrapper, .card-header, .accordion-header').filter({ hasText: 'Elements' }).or(page.getByRole('button', { name: 'Elements', exact: true })).or(page.getByRole('link', { name: 'Elements', exact: true })).or(page.locator('.card, .card-body').filter({ hasText: 'Elements' })).or(page.getByText('Elements', { exact: true })).first();
    await expect(targetEl).toBeVisible();
    await targetEl.click({ force: true });
    await page.waitForTimeout(400);

    // Step 3: Click on the 'Upload and Download' menu
    const targetEl_3 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Upload and Download\s*$/i }).or(page.getByRole('menuitem', { name: 'Upload and Download', exact: true })).or(page.getByRole('option', { name: 'Upload and Download', exact: true })).or(page.getByRole('link', { name: 'Upload and Download', exact: true })).or(page.getByRole('button', { name: 'Upload and Download', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Upload and Download\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Upload and Download' })).or(page.getByText('Upload and Download', { exact: true })).first();
    await expect(targetEl_3).toBeVisible();
    await targetEl_3.click({ timeout: 10000 }).catch(() => targetEl_3.click({ force: true }));

    // Step 4: Click the 'Download' button
    const targetEl_4 = page.getByRole('button', { name: 'Download', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: 'Download' })).or(page.getByRole('button', { name: 'Download' })).or(page.getByRole('link', { name: 'Download', exact: true })).or(page.getByRole('link', { name: 'Download' })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: 'Download' })).or(page.getByText('Download', { exact: true })).first();
    await expect(targetEl_4).toBeVisible();
    await targetEl_4.click({ force: true });

    // Step 5: Upload 'test-file.txt' into the 'Select a file' field
    const uploadFileInput = page.locator('#bespoke-file-input, #legacy-file-input, #aem-file-input, input[type="file"], .cq-FileUpload input, [data-id*="upload" i], [data-id*="file" i], input[aria-label*="upload" i], input[aria-label*="attach" i]').first();
    await uploadFileInput.setInputFiles({ name: 'test-file.txt', mimeType: 'application/octet-stream', buffer: Buffer.from('test file content') });

    // Step 6: Verify that the uploaded file path contains 'test-file.txt'
    const uploadFileInput_6 = page.getByText('test-file.txt');
    await expect(uploadFileInput_6).toBeVisible();
    await expect(uploadFileInput_6).toContainText('test-file.txt');

    // Step 7: Click on the 'Links' menu
    const targetEl_7 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Links\s*$/i }).or(page.getByRole('menuitem', { name: 'Links', exact: true })).or(page.getByRole('option', { name: 'Links', exact: true })).or(page.getByRole('link', { name: 'Links', exact: true })).or(page.getByRole('button', { name: 'Links', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Links\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Links' })).or(page.getByText('Links', { exact: true })).first();
    await expect(targetEl_7).toBeVisible();
    await targetEl_7.click({ timeout: 10000 }).catch(() => targetEl_7.click({ force: true }));

    // Step 8: Click the 'Created' link
    const targetEl_8 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Created\s*$/i }).or(page.getByRole('menuitem', { name: 'Created', exact: true })).or(page.getByRole('option', { name: 'Created', exact: true })).or(page.getByRole('link', { name: 'Created', exact: true })).or(page.getByRole('button', { name: 'Created', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Created\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Created' })).or(page.getByText('Created', { exact: true })).first();
    await expect(targetEl_8).toBeVisible();
    await targetEl_8.click({ timeout: 10000 }).catch(() => targetEl_8.click({ force: true }));

    // Step 9: Verify that the link response contains '201'
    const elementElement = page.getByText('201');
    await expect(elementElement).toBeVisible();
    await expect(elementElement).toContainText('201');

    // Step 10: Click the 'Bad Request' link
    const targetEl_10 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Bad Request\s*$/i }).or(page.getByRole('menuitem', { name: 'Bad Request', exact: true })).or(page.getByRole('option', { name: 'Bad Request', exact: true })).or(page.getByRole('link', { name: 'Bad Request', exact: true })).or(page.getByRole('button', { name: 'Bad Request', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Bad Request\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Bad Request' })).or(page.getByText('Bad Request', { exact: true })).first();
    await expect(targetEl_10).toBeVisible();
    await targetEl_10.click({ timeout: 10000 }).catch(() => targetEl_10.click({ force: true }));

    // Step 11: Verify that the link response contains '400'
    const elementElement_11 = page.getByText('400');
    await expect(elementElement_11).toBeVisible();
    await expect(elementElement_11).toContainText('400');

    // Step 12: Click on the 'Book Store Application' card
    const targetEl_12 = page.locator('.header-wrapper, .card-header, .accordion-header').filter({ hasText: 'Book Store Application' }).or(page.getByRole('button', { name: 'Book Store Application', exact: true })).or(page.getByRole('link', { name: 'Book Store Application', exact: true })).or(page.locator('.card, .card-body').filter({ hasText: 'Book Store Application' })).or(page.getByText('Book Store Application', { exact: true })).first();
    await expect(targetEl_12).toBeVisible();
    await targetEl_12.click({ force: true });
    await page.waitForTimeout(400);

    // Step 13: Click on the 'Book Store' menu
    const targetEl_13 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Book Store\s*$/i }).or(page.getByRole('menuitem', { name: 'Book Store', exact: true })).or(page.getByRole('option', { name: 'Book Store', exact: true })).or(page.getByRole('link', { name: 'Book Store', exact: true })).or(page.getByRole('button', { name: 'Book Store', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Book Store\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Book Store' })).or(page.getByText('Book Store', { exact: true })).first();
    await expect(targetEl_13).toBeVisible();
    await targetEl_13.click({ timeout: 10000 }).catch(() => targetEl_13.click({ force: true }));

    // Step 14: Type 'Git Pocket Guide' into the search box
    const searchInput = page.getByPlaceholder('search', { exact: false }).or(page.getByLabel('search', { exact: false })).or(page.locator(`input[id*="search" i], textarea[id*="search" i], input[name*="search" i], textarea[name*="search" i], input[placeholder*="search" i], textarea[placeholder*="search" i], [aria-label*="search" i]`)).or(page.locator('div, .form-group, .row, section, label').filter({ hasText: 'search' }).last().locator('input, textarea, [contenteditable="true"]').first()).first();
    await expect(searchInput).toBeVisible();
    await searchInput.fill('Git Pocket Guide');

    // Step 15: Click the 'Git Pocket Guide' link
    const targetEl_15 = page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item').filter({ hasText: /^\s*Git Pocket Guide\s*$/i }).or(page.getByRole('menuitem', { name: 'Git Pocket Guide', exact: true })).or(page.getByRole('option', { name: 'Git Pocket Guide', exact: true })).or(page.getByRole('link', { name: 'Git Pocket Guide', exact: true })).or(page.getByRole('button', { name: 'Git Pocket Guide', exact: true })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), li:not(:has(a)), a, button').filter({ hasText: /^\s*Git Pocket Guide\s*$/i })).or(page.locator('.menu-list a, .menu-list li:not(:has(a)), [role="menuitem"], [role="option"], .menu-item, li:not(:has(a)), a').filter({ hasText: 'Git Pocket Guide' })).or(page.getByText('Git Pocket Guide', { exact: true })).first();
    await expect(targetEl_15).toBeVisible();
    await targetEl_15.click({ timeout: 10000 }).catch(() => targetEl_15.click({ force: true }));

    // Step 16: Verify that the book details contain '9781449325862'
    const elementElement_16 = page.getByText('9781449325862');
    await expect(elementElement_16).toBeVisible();

    // Step 17: Click the 'Back To Book Store' button
    const targetEl_17 = page.getByRole('button', { name: 'Back To Book Store', exact: true }).or(page.locator('button, [role="button"], input[type="button"], input[type="submit"]').filter({ hasText: 'Back To Book Store' })).or(page.getByRole('button', { name: 'Back To Book Store' })).or(page.getByRole('link', { name: 'Back To Book Store', exact: true })).or(page.getByRole('link', { name: 'Back To Book Store' })).or(page.locator('.menu-list a, .menu-list li, li, a').filter({ hasText: 'Back To Book Store' })).or(page.getByText('Back To Book Store', { exact: true })).first();
    await expect(targetEl_17).toBeVisible();
    await targetEl_17.click({ force: true });

    // Step 18: Verify that the search box is visible
    const searchInput_18 = page.getByRole('searchbox').or(page.locator('#searchBox, input[type="search"], input[id*="search" i], input[name*="search" i], input[placeholder*="search" i], [aria-label*="search" i]')).first();
    await expect(searchInput_18).toBeVisible({ timeout: 5000 });
  });
});
