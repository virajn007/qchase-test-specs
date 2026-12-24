// Synced from QChase Automation Studio (Script ID: c2a00a84-7026-4d1d-897e-1d74e5481a47)
import { test, expect } from '@playwright/test';

test('Perceivable_Audit_01___Prerecorded_Captions_and_Audio_Description', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  const TestEnv = {
    URL: BASE_URL,
    USERNAME: process.env.TEST_USERNAME || '',
    PASSWORD: process.env.TEST_PASSWORD || '',
  };

  // Step 1: to {TestEnv}
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: Wait for the product catalog to load.
  // [AUTH] Automated login guard — injected by QChase (uses TestEnv credentials)
  const isLoginWallPresent = await page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').isVisible().catch(() => false);
  if (isLoginWallPresent) {
    const usernameField = page.locator('#user-name, #username, input[data-test="username"], input[name*="user" i]').first();
    const passwordField = page.locator('input[type="password"], input[data-test="password"], input[name="password"], #password').first();
    const submitButton = page.locator('#login-button, button[data-test="login-button"], input[data-test="login-button"], button[type="submit"], input[type="submit"]').first();
    if (TestEnv.USERNAME) await usernameField.fill(TestEnv.USERNAME).catch(() => {});
    if (TestEnv.PASSWORD) await passwordField.fill(TestEnv.PASSWORD).catch(() => {});
    if (await submitButton.isVisible().catch(() => false)) {
      await submitButton.click({ timeout: 5000 }).catch(() => {});
    } else {
      await passwordField.press('Enter').catch(() => {});
    }
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(1000);
  }

      // [AUTH] Automated login guard — injected by QChase (uses TestEnv credentials)
  const _userField = page.locator('#user-name, #username, input[type="text"][name*="user" i], input[type="email"], input[name*="user" i], input[placeholder*="user" i], input[data-test*="user" i], input[data-testid*="user" i]').first();
  let _passField = page.locator('#password, input[type="password"], input[data-test*="pass" i], input[data-testid*="pass" i]').first();
  if (await _userField.isVisible().catch(() => false) || await _passField.isVisible().catch(() => false)) {
    console.log('🔐 [AUTH] Active login wall detected. Performing automated login with TestEnv credentials...');
    const _user = TestEnv.USERNAME;
    const _pass = TestEnv.PASSWORD;
    if (_user && await _userField.isVisible().catch(() => false)) {
      await _userField.fill(_user);
      if (!await _passField.isVisible().catch(() => false)) {
        const _nextBtn = page.locator('button:has-text("Next"), button:has-text("Continue"), input[value*="Next" i], button[type="submit"], #login-button').first();
        if (await _nextBtn.isVisible().catch(() => false)) await _nextBtn.click().catch(() => {});
        else await _userField.press('Enter').catch(() => {});
        await page.waitForSelector('#password, input[type="password"], input[data-test*="pass" i]', { state: 'visible', timeout: 7000 }).catch(() => {});
        _passField = page.locator('#password, input[type="password"], input[data-test*="pass" i]').first();
      }
    }
    if (_pass && await _passField.isVisible().catch(() => false)) await _passField.fill(_pass);
    const _consentBox = page.locator('input[type="checkbox"][required], input[type="checkbox"][aria-required="true"], input[type="checkbox"][name*="agree" i], input[type="checkbox"][name*="term" i]').first();
    if (await _consentBox.isVisible().catch(() => false) && !await _consentBox.isChecked().catch(() => true)) await _consentBox.check({ force: true }).catch(() => {});
    const _submitBtn = page.locator('#login-button, button[type="submit"], input[type="submit"], [data-test="login-button"], button:has-text("Login"), button:has-text("Sign In"), button:has-text("Log In")').first();
    await _submitBtn.click({ force: true, timeout: 5000 }).catch(() => {});
    await page.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(500);
  }

  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // Step 3: Locate and play any prerecorded synchronized media available from the catalog; inspect its playback controls and available alternatives.
  const media = await page.locator('video, audio').evaluateAll(elements => elements.map((el, index) => ({
    index,
    type: el.tagName.toLowerCase(),
    controls: el.controls,
    paused: el.paused,
    label: el.getAttribute('aria-label') || el.getAttribute('title') || '',
    tracks: Array.from(el.querySelectorAll('track')).map(track => ({ kind: track.kind, label: track.label, src: track.src })),
    sources: Array.from(el.querySelectorAll('source')).map(source => source.src).filter(Boolean),
    nearbyTranscript: !!el.parentElement?.querySelector('a[href], [data-transcript], .transcript')
  })));

  const violations = [];
  for (const item of media) {
    if (!item.controls) violations.push({ criterion: 'WCAG 2.1.1', description: `${item.type} media ${item.index + 1} does not expose native playback controls.` });
    if (item.type === 'video' && !item.tracks.some(track => ['captions', 'subtitles'].includes(track.kind))) {
      violations.push({ criterion: 'WCAG 1.2.2', description: `Video media ${item.index + 1} has no captions or subtitles track.` });
    }
    if (item.type === 'audio' && !item.nearbyTranscript) {
      violations.push({ criterion: 'WCAG 1.2.1', description: `Audio media ${item.index + 1} has no nearby transcript alternative.` });
    }
  }

  for (const violation of violations) {
    console.error(`[A11Y VIOLATION] ${violation.criterion}: ${violation.description}`);
  }
  const violationCount = violations.length;
  expect(violationCount).toBe(0);

  // The catalog page has no media in the supplied DOM snapshot; if media is present at runtime, try to play the first item.
  if (media.length > 0) {
    await page.locator('video, audio').first().evaluate(async el => {
      try { await el.play(); return true; }
      catch (error) { return false; }
    });
  }

  // Step 4: Verify that all prerecorded synchronized media includes synchronized captions for its audio content.
  const mediaAudit = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('video')).map((video, index) => {
      const hasSource = Boolean(video.getAttribute('src') || video.currentSrc || video.querySelector('source[src]'));
      const isLive = Boolean(video.srcObject);
      const hasCaptions = Array.from(video.querySelectorAll('track')).some(track => track.kind.toLowerCase() === 'captions');
      return { index, hasSource, isLive, hasCaptions };
    }).filter(video => video.hasSource && !video.isLive);
  });

  const violations_4 = mediaAudit.filter(video => !video.hasCaptions);
  for (const violation of violations_4) {
    console.error('[A11Y VIOLATION] WCAG 1.2.2: Prerecorded video at index ' + violation.index + ' has no captions track for its audio content.');
  }
  const violationCount_4 = violations_4.length;
  expect(violationCount_4).toBe(0);

  // Step 5: Verify that prerecorded video content provides audio description for visual information not conveyed in its soundtrack.
  const videos = await page.locator('video').evaluateAll(elements => elements.map(video => ({
    src: video.currentSrc || video.getAttribute('src') || '(no direct source)',
    sources: Array.from(video.querySelectorAll('source')).map(source => source.src || source.getAttribute('src'))
  })));

  // The inventory page contains no prerecorded video, so WCAG 1.2.5 is not applicable here.
  let violationCount_5 = 0;
  if (videos.length > 0) {
    violationCount_5++;
    console.error('[A11Y VIOLATION] WCAG 1.2.5: Prerecorded video is present; its audio description cannot be verified from the page DOM.');
  }
  expect(violationCount_5).toBe(0);
});
