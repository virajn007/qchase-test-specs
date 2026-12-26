import { test, expect } from '@playwright/test';

test.describe('Verify Navigation to All Items Page', () => {
  test('Verify Navigation to All Items Page', async ({ page }) => {
    // 1. Navigate to the environment URL
    await test.step('Navigate to the website', async () => {
    await page.goto(process.env.TEST_ENV_URL || 'https://www.saucedemo.com');
    });

    // 2. Click on the hamburger menu icon on the top left
    await test.step('Open hamburger menu', async () => {
    // Using a more robust locator for the hamburger menu
    await page.locator('[aria-label="Open Menu"]').click();
    });

    // 3. Verify that the 'All Items' link is visible in the sidebar.
    await test.step('Verify All Items link visibility', async () => {
    const allItemsLink = page.locator('a[id="inventory_sidebar_link"]');
    await expect(allItemsLink).toBeVisible();
    });

    // 4. Click the 'All Items' link.
    await test.step('Click All Items link', async () => {
    await page.locator('a[id="inventory_sidebar_link"]').click();
    });

    // 5. Verify that the page title indicates the 'All Items' view.
    await test.step('Verify page title for All Items view', async () => {
    // Assuming the page title or a specific element indicates the 'All Items' view
    // For saucedemo, the title is usually part of the main content header
    const pageTitle = page.locator('.title');
    await expect(pageTitle).toHaveText('Products');
    });

    // 6. Verify that the product listing container is visible after clicking 'All Items'.
    await test.step('Verify product listing container visibility', async () => {
    const productListing = page.locator('.inventory_list');
    await expect(productListing).toBeVisible();
    // Additionally, check if there are any products listed
    await expect(page.locator('.inventory_item')).toHaveCount({ min: 1 });
    });
  });
});
