// Synced from QChase Automation Studio (Script ID: f2d2275d-ce59-49cd-b636-286f4834763e)
import { test, expect } from '@playwright/test';

test('Verify_Swag_Labs_Login_Authenticator', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  // Step 1: [NAVIGATE] Navigate to 'https://www.saucedemo.com'
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(new RegExp('^' + BASE_URL.replace(/\/$/, '') + '(/.*)?$'));

  // Step 2: [TYPE] Enter '{{username}}' into the Username field
  const usernameInput = page.locator('#user-name');
  await expect(usernameInput).toBeVisible();
  await usernameInput.fill('{{username}}');
  await expect(usernameInput).toHaveValue('{{username}}');

  // Step 3: [TYPE] Enter '{{password}}' into the Password field
  const passwordInput = page.locator('#password');
  await expect(passwordInput).toBeVisible();
  await passwordInput.fill('{{password}}');
  await expect(passwordInput).toHaveValue('{{password}}');
});
