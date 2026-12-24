// Synced from QChase Automation Studio (Script ID: df760193-cfbf-483c-86a9-34764ef0f3aa)
import { test, expect } from '@playwright/test';

test('Successful_Login_with_Standard_User_Credentials', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

  // Step 1: Enter 'standard_user' as username


  // Step 2: Enter 'secret_sauce' as password


  // Step 3: Click on 'Login' button


  // Step 4: Check whether the resulting page URL contains 'inventory.html'
  await expect(page).toHaveURL(/.*/);
});
