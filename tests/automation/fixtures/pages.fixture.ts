import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

export interface PageRegistry {
  loginPage: LoginPage;
}

export const test = base.extend<{ pages: PageRegistry }>({
  pages: async ({ page }, use) => {
    await use({
      loginPage: new LoginPage(page),
    });
  },
});

export { expect };
