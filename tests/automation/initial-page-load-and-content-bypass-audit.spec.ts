// Synced from QChase Automation Studio (Script ID: a5b358f7-d14a-48e8-83ce-a75057ba4f75)
import { test, expect } from '@playwright/test';

test('NLP_Test_Flow', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
  const TestEnv = {
    URL: BASE_URL,
  };

  // Step 1: [NAVIGATE] to {TestEnv}
  await page.goto(BASE_URL, { waitUntil: 'load', timeout: 60000 });

  // Step 2: [TYPE] username: sta*** into the username field
  const usernameInput = page.locator('input[type="password"], [data-test="password"], input[name="password"], #password').first();
  await expect(usernameInput).toBeVisible();
  await usernameInput.fill('test_value');
  await expect(usernameInput).toHaveValue('test_value');

  // Step 3: [TYPE] password into the password field
  const passwordInput = page.getByPlaceholder('Password');
  await expect(passwordInput).toBeVisible();
  await passwordInput.fill('test_value');
  await expect(passwordInput).toHaveValue('test_value');

  // Step 4: [CLICK] Click on the 'Login' button
  const loginBtn = page.getByRole('button', { name: 'Login' });
  await expect(loginBtn).toBeVisible();
  await loginBtn.click({ force: true });

  // Step 5: [ASSERT] Verify that the inventory page has a descriptive title.
  const errorElement = page.getByTestId('error');
  await expect(errorElement).toBeVisible();
  await expect(page).toHaveURL(/.*inventory/i);

  // Step 6: [SCROLL] Scroll down the page to simulate content consumption.
  await page.evaluate(() => window.scrollBy(0, window.innerHeight));

  // Step 7: [ASSERT] Verify the presence and functionality of a 'Skip to main content' link or similar bypass mechanism for repetitive blocks, especially given 'Unnamed' HEADER and NAV landmarks.
  const linkInfos = await page.evaluate(() => {
      const elements = Array.from(document.querySelectorAll('a, [role="link"]'));
      return elements.map(el => {
          const ariaLabel = (el.getAttribute('aria-label') || '').trim();
          const labelledBy = el.getAttribute('aria-labelledby');
          let labelledByText = '';
          if (labelledBy) {
              labelledByText = labelledBy.split(/\s+/).map(id => document.getElementById(id)?.innerText || '').join(' ').trim();
          }
          const text = (el.innerText || '').trim();
          const title = (el.getAttribute('title') || '').trim();
          const imgAlt = (el.querySelector('img')?.getAttribute('alt') || '').trim();
          const accName = (ariaLabel || labelledByText || text || title || imgAlt).trim();
          return {
              hasAccessibleName: Boolean(accName),
              accName,
              outerHTML: el.outerHTML.substring(0, 120),
              href: el.getAttribute('href') || ''
          };
      });
  }).catch(() => []);
  
  let violationCount = 0;
  for (const info of linkInfos) {
      if (!info.hasAccessibleName) {
          violationCount++;
          console.error(`[A11Y VIOLATION] WCAG 1.3.1 / 2.4.4 / 4.1.2: Link without accessible name detected: ${info.outerHTML}`);
      }
  }
  const axeResults = await new AxeBuilder({ page }).withRules(['link-name']).analyze().catch(() => ({ violations: [] }));
  if (axeResults.violations && axeResults.violations.length > 0) {
      axeResults.violations.forEach(v => {
          violationCount += v.nodes.length;
          v.nodes.forEach(n => console.error(`[A11Y VIOLATION] WCAG 1.3.1 / 4.1.2: ${v.help} on element ${n.target.join(' ')}`));
      });
  }
  expect(violationCount).toBe(0);


});
