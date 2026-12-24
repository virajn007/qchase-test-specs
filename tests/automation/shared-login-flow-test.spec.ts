// Synced from QChase Automation Studio (Script ID: ca073b37-88da-4eba-a925-78df58edc0da)
import { test, expect } from '@playwright/test';

test('Shared_Login_Flow_test', async ({ page }) => {
  const BASE_URL = process.env.BASE_URL || '';

  // --- Pre-Execution Setup & Element Declarations ---
  const productName = 'Sauce Labs Backpack';
  const usernameInput = page.getByRole('textbox', { name: 'Username' });
  const passwordInput = page.locator('#password');
  const loginButton = page.getByRole('button', { name: 'Login' });
  const addToCartButton = page.locator('.inventory_item').filter({ hasText: productName }).getByRole('button', { name: 'Add to cart' });
  const cartIcon = page.getByTestId('shopping-cart-link');
  const productInCartText = page.getByText(productName);

  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

  // Step 1: Enter {{vault.PROD_ENV_USERNAME}} into the username field
  await expect(usernameInput).toBeVisible();
    await usernameInput.fill('{{vault.PROD_ENV_USERNAME}}');
    await expect(usernameInput).toHaveValue('{{vault.PROD_ENV_USERNAME}}');

  // Step 2: Enter {{vault.PROD_ENV_PASSWORD}} into the password field.
  await expect(passwordInput).toBeVisible();
    await passwordInput.fill('{{vault.PROD_ENV_PASSWORD}}');
    await expect(passwordInput).toHaveValue('{{vault.PROD_ENV_PASSWORD}}');

  // Step 3: Click on the Login button.
  const loginBtn = page.getByRole('button', { name: 'Login' });
    await expect(loginBtn).toBeVisible();
    await loginBtn.click({ force: true });

  // Step 4: Verify whether the user is navigated to the Inventory page.
  await expect(page).toHaveURL(/.*inventory\.html/);

  // Step 5: Click on the 'Add to Cart' button on the $ProductName block on the page
  const addToCartBtn = page.locator('.inventory_item').filter({ hasText: productName }).getByRole('button', { name: 'Add to cart' });
    await expect(addToCartBtn).toBeVisible();
    await addToCartBtn.click({ force: true });

  // Step 6: Verify if on the right-hand corner of the page, the Cart icon button shows a product count badge with 1 product on it.
  await expect(cartIcon).toHaveText('1');

  // Step 7: Click on the Cart icon
  const cartBtn = page.getByTestId('shopping-cart-link');
    await expect(cartBtn).toBeVisible();
    await cartBtn.click({ force: true });

  // Step 8: Verify if the page has the $ProductName product listed on the page.
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
});
