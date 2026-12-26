import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Username Input
    this.usernameInput = page.locator('#user-name');
    // Fallbacks: [data-test="username"]
    // Password Input
    this.passwordInput = page.locator('#password');
    // Fallbacks: [data-test="password"]
    // Login Button
    this.loginButton = page.locator('#login-button');
    // Fallbacks: [data-test="login-button"]
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com');
  }
}
