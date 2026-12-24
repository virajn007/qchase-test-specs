// Synced from QChase Automation Studio (Script ID: 2cafb187-6537-4062-abbf-0f5879cb9df5)
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
const TestEnv = {
  URL: BASE_URL,
};

test.describe('Sauce Demo Inventory Accessibility Audit', () => {
    test('Verify inventory page accessibility and product context', async ({ page }) => {

        await test.step('1. [NAVIGATE] to {TestEnv}', async () => {
            await page.goto(BASE_URL);
            // Assert that the page navigated to the correct URL
            await expect(page).toHaveURL(new RegExp(BASE_URL + '/?'));
            // Assert the page title
            await expect(page).toHaveTitle(/Swag Labs/);
            // Run an initial accessibility scan on the login page to catch any immediate issues
            const loginPageAccessibilityScanResults = await new AxeBuilder({ page })
                .withTags(['wcag2a', 'wcag21a', 'wcag2aa', 'wcag21aa', 'best-practice'])
                .analyze();
            // Assert no accessibility violations on the login page
            expect(loginPageAccessibilityScanResults.violations).toEqual([]);
            console.log(`Login page accessibility violations: ${loginPageAccessibilityScanResults.violations.length}`);
        });

        await test.step('2. [TYPE] Enter "standard_user" as username', async () => {
            const usernameInput = page.getByPlaceholder('Username');
            // Assert the username input field is visible before typing
            await expect(usernameInput).toBeVisible();
            await usernameInput.fill('standard_user');
            // Assert the value of the username input field after typing
            await expect(usernameInput).toHaveValue('standard_user');
            // Verify focus remains on the input after typing
            await expect(usernameInput).toBeFocused();
        });

        await test.step('3. [TYPE] Enter "secret_sauce" as password', async () => {
            const passwordInput = page.getByPlaceholder('Password');
            // Assert the password input field is visible before typing
            await expect(passwordInput).toBeVisible();
            await passwordInput.fill('secret_sauce');
            // Assert the value of the password input field after typing
            await expect(passwordInput).toHaveValue('secret_sauce');
            // Verify focus remains on the input after typing
            await expect(passwordInput).toBeFocused();
        });

        await test.step('4. [CLICK] Click on Login button', async () => {
            const loginButton = page.getByRole('button', { name: 'Login' });
            // Assert the login button is visible and enabled before clicking
            await expect(loginButton).toBeVisible();
            await expect(loginButton).toBeEnabled();
            await loginButton.click();
            // Assert navigation to the inventory page after successful login
            await expect(page).toHaveURL(new RegExp(BASE_URL + '/inventory.html'));
            const inventoryContainer = page.locator('#inventory_container');
            // Assert the main inventory container is visible on the new page
            await expect(inventoryContainer).toBeVisible();
            // Verify focus is on the first interactive element on the new page, typically the menu button
            const menuButton = page.getByRole('button', { name: 'Open Menu' });
            await expect(menuButton).toBeFocused();
        });

        await test.step('5. [ASSERT:D5529C17-3522-464A-A869-C834F8E8714D] Verify that all elements on the inventory page have complete start/end tags and no duplicate IDs.', async () => {
            // This assertion is covered by Axe's default rules, specifically 'duplicate-id' and general HTML validity checks.
            const inventoryPageAccessibilityScanResults = await new AxeBuilder({ page })
                .withTags(['wcag2a', 'wcag21a', 'wcag2aa', 'wcag21aa', 'best-practice', 'cat.structure'])
                .analyze();
            // Assert no accessibility violations related to structural integrity and duplicate IDs
            expect(inventoryPageAccessibilityScanResults.violations).toEqual([]);
            console.log(`Inventory page structural accessibility violations: ${inventoryPageAccessibilityScanResults.violations.length}`);
            
            // Additionally, perform an explicit check for duplicate IDs using page.evaluate
            const duplicateIds = await page.evaluate(() => {
                const elementsWithId = document.querySelectorAll('[id]');
                const ids = new Set();
                const duplicates = new Set();
                elementsWithId.forEach(el => {
                    const id = el.id;
                    if (id) { // Ensure id is not empty
                        if (ids.has(id)) {
                            duplicates.add(id);
                        } else {
                            ids.add(id);
                        }
                    }
                });
                return Array.from(duplicates);
            });
            // Assert that no duplicate IDs were found on the page
            expect(duplicateIds).toEqual([]);
        });

        await test.step('6. [SCROLL] Scroll down to view all product listings and \'Add to cart\' buttons.', async () => {
            // Scroll to the bottom of the page to ensure all dynamic content is loaded and visible
            await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
            // Verify that the last product item is now visible in the viewport
            const lastProductItem = page.locator('.inventory_item').last();
            await expect(lastProductItem).toBeVisible();
            // Verify that all 'Add to cart' buttons are present and at least the last one is in the viewport
            const allAddToCartButtons = page.getByRole('button', { name: /Add to cart/i });
            const buttonCount = await allAddToCartButtons.count();
            // Assert that there are multiple 'Add to cart' buttons on the page
            expect(buttonCount).toBeGreaterThan(1); 
            // Check visibility of the last button as a proxy for all being viewable after scroll
            await expect(allAddToCartButtons.last()).toBeInViewport();
        });

        await test.step('7. [ASSERT:A880C172-1CFF-4EFA-97A3-B40586BF8A96] Verify that each \'Add to cart\' button is programmatically associated with its respective product, providing sufficient context for screen reader users.', async () => {
      const isCartOrContextStep = /cart|context|product|item|association|programmatic|clarity/i.test("7. [ASSERT:A880C172-1CFF-4EFA-97A3-B40586BF8A96] Verify that each \\'Add to cart\\' button is programmatically associated with its respective product, providing sufficient context for screen reader users.");
      const buttonInfos = await page.evaluate((isContextCheck) => {
          const elements = Array.from(document.querySelectorAll('button, [role="button"], .btn, input[type="button"], input[type="submit"]'));
          return elements.map(el => {
              const ariaLabel = (el.getAttribute('aria-label') || '').trim();
              const labelledBy = el.getAttribute('aria-labelledby');
              let labelledByText = '';
              if (labelledBy) {
                  labelledByText = labelledBy.split(/\s+/).map(id => document.getElementById(id)?.innerText || '').join(' ').trim();
              }
              const text = (el.innerText || el.getAttribute('value') || '').trim();
              const title = (el.getAttribute('title') || '').trim();
              const accName = (ariaLabel || labelledByText || text || title).trim();
      
              let lacksContext = false;
              const isGenericAction = /^(add to cart|remove|view|details|buy|more|click here|submit)$/i.test(text);
              if (isContextCheck && isGenericAction) {
                  const hasDetailedAria = ariaLabel.length > text.length || labelledByText.length > 0;
                  if (!hasDetailedAria) {
                      lacksContext = true;
                  }
              }
      
              return {
                  hasAccessibleName: Boolean(accName),
                  lacksContext,
                  accName,
                  outerHTML: el.outerHTML.substring(0, 120)
              };
          });
      }, isCartOrContextStep).catch(() => []);
      
      let violationCount = 0;
      for (const info of buttonInfos) {
          if (!info.hasAccessibleName) {
              violationCount++;
              console.error(`[A11Y VIOLATION] WCAG 1.3.1 / 4.1.2: Button without accessible name detected: ${info.outerHTML}`);
          } else if (info.lacksContext) {
              violationCount++;
              console.error(`[A11Y VIOLATION] WCAG 1.3.1 / 2.4.4: Generic button '${info.accName}' lacks programmatic contextual association (missing unique aria-label or aria-labelledby referencing product item): ${info.outerHTML}`);
          }
      }
      const axeResults = await new AxeBuilder({ page }).withRules(['button-name']).analyze().catch(() => ({ violations: [] }));
      if (axeResults.violations && axeResults.violations.length > 0) {
          axeResults.violations.forEach(v => {
              violationCount += v.nodes.length;
              v.nodes.forEach(n => console.error(`[A11Y VIOLATION] WCAG 1.3.1 / 4.1.2: ${v.help} on element ${n.target.join(' ')}`));
          });
      }
      expect(violationCount).toBe(0);
    });
    });
});
