import { test, expect } from '@playwright/test';

test.describe('Image and Icon Rendering Check', () => {
  test('Image and Icon Rendering Check', async ({ page }) => {
    // Step 1: Navigate to https://www.saucedemo.com
    await page.goto(BASE_URL, { waitUntil: 'load', timeout: 60000 });

    // Step 2: Type 'standard_user' into the 'Username' field
    await page.getByPlaceholder('Username').fill('standard_user');

    // Step 3: Type 'secret_sauce' into the 'Password' field
    await page.locator('#password, input[type="password"], [data-test="password"]').first().fill('secret_sauce');

    // Step 4: Click on the 'Login' button
    await page.locator('#login-button, [data-test="login-button"], button[type="submit"]').first().click();

    // Step 5: [ASSERT:f0ad611e-0877-4979-996a-f21604a275c4] Verify high-DPI image scaling on product thumbnails
    const images = await page.locator('.inventory_item_img').all();
    for (const img of images) {
    const box = await img.boundingBox();
    expect(box).not.toBeNull();

    const isHighDPI = await img.evaluate((el) => {
    const htmlImg_5 = el;
    return htmlImg_5.complete && htmlImg_5.naturalWidth > 0;
    });
    expect(isHighDPI).toBe(true);

    const dimensions = await img.evaluate((el) => {
    const htmlImg_5 = el;
    return { naturalWidth: htmlImg_5.naturalWidth, naturalHeight: htmlImg_5.naturalHeight };
    });

    // Verify aspect ratio preservation (tolerance 0.25)
    const naturalRatio = dimensions.naturalWidth / dimensions.naturalHeight;
    const displayRatio = box.width / box.height;
    expect(Math.abs(naturalRatio - displayRatio)).toBeLessThanOrEqual(0.25);

    // Verify natural resolution is sufficient for display size
    expect(dimensions.naturalWidth).toBeGreaterThanOrEqual(box.width);
    }

    // Step 6: [ASSERT:e16fda8e-cd14-4ae5-b447-d87eee2ad7cc] Verify icon alignment within flex containers
    const elements = await page.locator('.inventory_item_img, .inventory_item_label').all();
    for (const el of elements) {
    const alignment = await el.evaluate((node) => {
    const style = window.getComputedStyle(node.parentElement);
    return style.display === 'flex' ? style.alignItems : 'not-flex';
    });
    expect(alignment).not.toBe('not-flex');
    }
  });
});
