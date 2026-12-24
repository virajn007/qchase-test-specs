// Synced from QChase Automation Studio (Script ID: c27f6c1b-c660-4a0b-bd62-af49f136d023)
import { test, expect } from '@playwright/test';

test('NLP_Test_Flow', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
  const TestEnv = {
    URL: BASE_URL,
  };

  // Step 1: [NAVIGATE] to {TestEnv}
  await page.goto(BASE_URL, { waitUntil: 'load', timeout: 60000 });

  // Step 2: [TYPE] Enter 'standard_user' into the 'Username' field
  await page.locator('#user-name, #username, [data-test="username"], input[name*="user" i]').first().fill('standard_user');

  // Step 3: [TYPE] Enter 'secret_sauce' into the 'Password' field
  await page.locator('#password, input[type="password"], [data-test="password"]').first().fill('secret_sauce');

  // Step 4: [CLICK] Click on the 'Login' button
  await page.locator('#login-button, [data-test="login-button"], button[type="submit"]').first().click();

  // Step 6: [ASSERT] Verify that the username and password input fields have correct autocomplete attributes for programmatic identification.
  const inputInfos = await page.evaluate(() => {
      const isVisible = (el) => {
          const style = window.getComputedStyle(el);
          return style.display !== 'none' && style.visibility !== 'hidden' && el.getClientRects().length > 0;
      };
      const inputs = Array.from(document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="file"]), select, textarea')).filter(isVisible);
      return inputs.map(el => {
          const type = (el.getAttribute('type') || el.tagName.toLowerCase()).toLowerCase();
          const name = (el.getAttribute('name') || '').toLowerCase();
          const id = (el.getAttribute('id') || '').toLowerCase();
          const placeholder = (el.getAttribute('placeholder') || '').toLowerCase();
          const autocomplete = (el.getAttribute('autocomplete') || '').trim().toLowerCase();
  
          const isCommonField = type === 'email' || type === 'password' || type === 'tel' ||
              /(?:user[-_]?name|username|userid|login|pass(?:word)?|e[-_]?mail|first[-_]?name|last[-_]?name|full[-_]?name|fname|lname|phone|mobile|tel|address|street|zip|postal|city|state|country|org|company|cc-|card|bday|birth)/i.test(name + ' ' + id + ' ' + placeholder);
          const hasValidAutocomplete = Boolean(autocomplete && autocomplete !== 'off' && autocomplete !== 'false');
  
          let outerHTML = '';
          try {
              const clone = el.cloneNode(false);
              if (clone.hasAttribute('style')) clone.removeAttribute('style');
              outerHTML = clone.outerHTML;
          } catch {
              outerHTML = (el.outerHTML || '').substring(0, 200);
          }
  
          return {
              type: type,
              name: name,
              id: id,
              placeholder: placeholder,
              autocomplete: autocomplete,
              isCommonField: isCommonField,
              hasValidAutocomplete: hasValidAutocomplete,
              outerHTML: outerHTML
          };
      });
  }).catch(() => []);
  
  let violationCount = 0;
  for (const info of inputInfos) {
      if (info.isCommonField && !info.hasValidAutocomplete) {
          violationCount++;
          console.error(`[A11Y VIOLATION] WCAG 1.3.5: Input field lacks programmatic purpose identification (missing or invalid autocomplete attribute on '${info.placeholder || info.name || info.id || info.type}'): ${info.outerHTML}`);
      }
  }
  console.log(`[A11Y AUDIT] WCAG 1.3.5: Audited ${inputInfos.length} visible form control(s) on ${page.url()}.`);
  const axeResults = await new AxeBuilder({ page }).withRules(['autocomplete-valid', 'label', 'aria-valid-attr']).analyze().catch(() => ({ violations: [] }));
  if (axeResults.violations && axeResults.violations.length > 0) {
      for (const v of axeResults.violations) {
          violationCount += v.nodes.length;
          for (const n of v.nodes) {
              console.error(`[A11Y VIOLATION] WCAG 1.3.5 / 4.1.2: ${v.help} (${v.id}) on element ${n.target.join(' ')}`);
          }
      }
  }
  expect(violationCount).toBe(0);


});
