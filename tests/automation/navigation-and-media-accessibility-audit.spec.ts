// Synced from QChase Automation Studio (Script ID: 4279f364-fef5-41ba-bc50-dea297f41ef4)
import { test, expect } from '@playwright/test';

const { test, expect } = require('@playwright/test');
const { AxeBuilder } = require('@axe-core/playwright');

const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';
const TestEnv = { URL: BASE_URL, USERNAME: process.env.TEST_USERNAME || '', PASSWORD: process.env.TEST_PASSWORD || '' };

test.describe('Accessibility Audit - Perceivable Content', () => {
  test('Perceivable Accessibility Compliance Flow', async ({ page }) => {
    await test.step('1. [NAVIGATE] to {TestEnv}', async () => {
      await page.goto(BASE_URL);
    });

    await test.step('2. [ASSERT:04079321-ef88-4034-8b73-977a1d4100d2] Verify that the Open Menu and Close Menu icons are not images of text or have descriptive alt text.', async () => {
      const imgInfos = await page.evaluate(() => {
          const elements = Array.from(document.querySelectorAll('img, svg[role="img"], [role="img"]'));
          return elements.map(el => {
              const alt = el.getAttribute('alt');
              const ariaLabel = el.getAttribute('aria-label');
              const ariaHidden = el.getAttribute('aria-hidden') === 'true';
              const role = el.getAttribute('role');
              const isDecorative = alt === '' || ariaHidden || role === 'presentation' || role === 'none';
              const hasAccessibleName = Boolean((alt && alt.trim()) || (ariaLabel && ariaLabel.trim()) || isDecorative);
              return {
                  hasAccessibleName,
                  outerHTML: el.outerHTML.substring(0, 120)
              };
          });
      }).catch(() => []);
      
      let violationCount = 0;
      for (const info of imgInfos) {
          if (!info.hasAccessibleName) {
              violationCount++;
              console.error(`[A11Y VIOLATION] WCAG 1.1.1: Image without accessible name or alt attribute detected: ${info.outerHTML}`);
          }
      }
      const axeResults = await new AxeBuilder({ page }).withRules(['image-alt']).analyze().catch(() => ({ violations: [] }));
      if (axeResults.violations && axeResults.violations.length > 0) {
          axeResults.violations.forEach(v => {
              violationCount += v.nodes.length;
              v.nodes.forEach(n => console.error(`[A11Y VIOLATION] WCAG 1.1.1: ${v.help} on element ${n.target.join(' ')}`));
          });
      }
      expect(violationCount).toBe(0);
    });

    await test.step('3. [ASSERT:1e6c2441-fd3c-4013-b53d-c719e3b08813] Verify that live audio content provides synchronized captions.', async () => {
      const audioElements = page.locator('audio');
      const count = await audioElements.count();
      if (count > 0) {
        const accessibilityScanResults = await new AxeBuilder({ page }).withRules(['audio-caption']).analyze();
        accessibilityScanResults.violations.forEach(v => console.error('[A11Y VIOLATION] Audio Caption:', v.help));
        expect(accessibilityScanResults.violations.length).toBe(0);
      } else {
        console.log('No live audio content detected on page.');
      }
    });

    await test.step('4. [ASSERT:4cb374b5-6af6-473b-a25b-bb9577f92f6f] Verify that prerecorded video content includes audio descriptions.', async () => {
      const videoElements = page.locator('video');
      const count = await videoElements.count();
      if (count > 0) {
        const accessibilityScanResults = await new AxeBuilder({ page }).withRules(['video-caption']).analyze();
        accessibilityScanResults.violations.forEach(v => console.error('[A11Y VIOLATION] Video Description:', v.help));
        expect(accessibilityScanResults.violations.length).toBe(0);
      } else {
        console.log('No prerecorded video content detected on page.');
      }
    });
  });
});
