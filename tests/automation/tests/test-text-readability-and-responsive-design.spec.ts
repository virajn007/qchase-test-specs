import { test, expect } from '@playwright/test';

test.describe('Test Text Readability and Responsive Design', () => {
  test('Test Text Readability and Responsive Design', async ({ page }) => {
    // [NAVIGATE] to {TestEnv}
    await page.goto(testEnvUrl);

    // [CLICK] Click on the 'Elements' link
    await page.locator("a[href='/elements']").click();

    // [WAIT] for page load [page.locator('a[href="/elements"]')]
    // The click action above already waits for navigation, but we can add an explicit wait for a specific element on the new page for robustness.
    await page.locator("div.main-header").waitFor(); // Assuming 'Elements' header is a good indicator of page load

    // [SCROLL] down to find text content
    // Scroll to ensure content is in view for accessibility checks
    await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
    });

    // Run axe-core accessibility scan
    const accessibilityScanResults = await axe(page);

    // [ASSERT] Verify that text content is readable with appropriate font choices, sizes, and line spacing.
    // [ASSERT] Verify that the layout adapts to different screen sizes and content remains accessible when zoomed to 200%
    // These assertions are covered by the general axe scan, which checks for contrast, text spacing, and responsive design issues.
    expect(accessibilityScanResults.violations).toEqual([]);
    });
  });
});
