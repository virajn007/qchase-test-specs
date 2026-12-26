import { test, expect } from '@playwright/test';

test.describe('Audit_Perceivable_ImagesOfTextUsage_e9070dd8-d211-4a8d-8176-5d21aa818b4d', () => {
  test('Audit_Perceivable_ImagesOfTextUsage_e9070dd8-d211-4a8d-8176-5d21aa818b4d', async ({ page }) => {
    // Step 1: to {TestEnv}
    await page.goto(BASE_URL);
    await page.goto(BASE_URL);

    // Step 2: Perform a general accessibility audit of the visible content on the inventory page, focusing on text elements.
    // Perform a comprehensive accessibility scan on the entire page content
    const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag21a', 'wcag2aa', 'wcag21aa', 'best-practice']) // Include common WCAG standards and best practices
    .analyze();

    // Log any accessibility violations found for debugging purposes
    if (accessibilityScanResults.violations.length > 0) {
    console.warn('Accessibility Violations Found:', accessibilityScanResults.violations);
    }

    // Assert that no accessibility violations are present on the inventory page.
    // This audit specifically focuses on text elements, so issues like contrast, font size,
    // and text alternatives would be critical here.
    expect(accessibilityScanResults.violations).toHaveLength(0); // Verify no accessibility violations

    // Step 3: Verify that essential text elements like product titles, prices, and navigation items are rendered as actual HTML text, not as images.
    // Locate all product title links using the provided locator
    const productTitleLinks = page.locator('a[data-test$="-title-link"]');
    // Assert that at least one product title link is present on the page
    await expect(productTitleLinks).toHaveCountGreaterThan(0);

    // Iterate through each product title link to verify it's HTML text
    const titleCount = await productTitleLinks.count();
    for (let i = 0; i < titleCount; i++) {
    const titleLink = productTitleLinks.nth(i);
    // Assert that the element itself is not an <img> tag
    await expect(titleLink).not.toHaveJSProperty('tagName', 'IMG');
    // Assert that the element does not contain any <img> children
    const hasImageChild = await titleLink.evaluate(el => el.querySelector('img') !== null);
    expect(hasImageChild).toBe(false); // Verify no image children within the title link
    // Assert that the element has visible text content
    await expect(titleLink).toHaveText(/./); // Verify it contains some text
    }

    // Locate all product price elements
    const productPrices = page.locator('.inventory_item_price');
    // Assert that at least one product price element is present on the page
    await expect(productPrices).toHaveCountGreaterThan(0);

    // Iterate through each product price element to verify it's HTML text
    const priceCount = await productPrices.count();
    for (let i = 0; i < priceCount; i++) {
    const priceElement = productPrices.nth(i);
    // Assert that the element itself is not an <img> tag
    await expect(priceElement).not.toHaveJSProperty('tagName', 'IMG');
    // Assert that the element does not contain any <img> children
    const hasImageChild = await priceElement.evaluate(el => el.querySelector('img') !== null);
    expect(hasImageChild).toBe(false); // Verify no image children within the price element
    // Assert that the element has text content matching a price format
    await expect(priceElement).toHaveText(/^\$\d+(\.\d{2})?$/); // Verify it contains text in a currency format
    }

    // Locate the main shopping cart navigation link
    const shoppingCartLink = page.locator('.shopping_cart_link');
    // Assert that the shopping cart link is visible on the page
    await expect(shoppingCartLink).toBeVisible();

    // Verify the shopping cart link is HTML text
    // Assert that the element itself is not an <img> tag
    await expect(shoppingCartLink).not.toHaveJSProperty('tagName', 'IMG');
    // Assert that the element does not contain any <img> children
    const hasImageChildCart = await shoppingCartLink.evaluate(el => el.querySelector('img') !== null);
    expect(hasImageChildCart).toBe(false); // Verify no image children within the cart link
    // Assert that the element has an accessible name related to 'cart'
    await expect(shoppingCartLink).toHaveAccessibleName(/cart/i); // Verify it has an accessible name
  });
});
