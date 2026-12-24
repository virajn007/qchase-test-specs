// Synced from QChase Automation Studio (Script ID: 4f7f781f-7368-4d3e-9cff-00dad0d0400b)
import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'https://example.com';
const TestEnv = {
  URL: BASE_URL,
};

test.describe('Automated Test Journey', () => {
  test('Image_and_Icon_Rendering_Check', async ({ page }) => {
    // 1. [NAVIGATE] Navigate to https://www.saucedemo.com
    await test.step('1. [NAVIGATE] Navigate to https://www.saucedemo.com', async () => {
      await page.goto(BASE_URL, { waitUntil: 'load', timeout: 60000 });
    });

    // 2. [TYPE] Type 'standard_user' into the 'Username' field
    await test.step('2. [TYPE] Type \'standard_user\' into the \'Username\' field', async () => {
      await page.getByPlaceholder('Username').fill('standard_user');
    });

    // 3. [TYPE] Type 'secret_sauce' into the 'Password' field
    await test.step('3. [TYPE] Type \'secret_sauce\' into the \'Password\' field', async () => {
      await page.locator('#password, input[type="password"], [data-test="password"]').first().fill('secret_sauce');
    });

    // 4. [CLICK] Click on the 'Login' button
    await test.step('4. [CLICK] Click on the \'Login\' button', async () => {
      await page.locator('#login-button, [data-test="login-button"], button[type="submit"]').first().click();
    });

    // 5. [ASSERT] [ASSERT:f0ad611e-0877-4979-996a-f21604a275c4] Verify high-DPI image scaling on product thumbnails
    await test.step('5. [ASSERT] [ASSERT:f0ad611e-0877-4979-996a-f21604a275c4] Verify high-DPI image scaling on product thumbnails', async () => {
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
    });

    // 6. [ASSERT] [ASSERT:e16fda8e-cd14-4ae5-b447-d87eee2ad7cc] Verify icon alignment within flex containers
    await test.step('6. [ASSERT] [ASSERT:e16fda8e-cd14-4ae5-b447-d87eee2ad7cc] Verify icon alignment within flex containers', async () => {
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
});
