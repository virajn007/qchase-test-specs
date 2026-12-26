import { test, expect } from '@playwright/test';

test.describe('Shared Login Flow test', () => {
  test('Shared Login Flow test', async ({ page }) => {
    // Step 0: Navigate to target application
    await page.goto(process.env.BASE_URL || '/');

    // Step 1: Enter {{vault.PROD_ENV_USERNAME}} into the username field
    await expect(usernameInput).toBeVisible();
    await usernameInput.fill((process.env.VAULT_PROD_ENV_USERNAME || ''));
    await expect(usernameInput).toHaveValue((process.env.VAULT_PROD_ENV_USERNAME || ''));

    // Step 2: Enter {{vault.PROD_ENV_PASSWORD}} into the password field.
    await expect(passwordInput).toBeVisible();
    await passwordInput.fill((process.env.VAULT_PROD_ENV_PASSWORD || ''));
    await expect(passwordInput).toHaveValue((process.env.VAULT_PROD_ENV_PASSWORD || ''));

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
});
