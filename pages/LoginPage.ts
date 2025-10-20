import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly usernameInput = this.page.locator('input[name="username"]');
  readonly passwordInput = this.page.locator('input[name="password"]');
  readonly loginButton = this.page.locator('button[type="submit"]');
  readonly forgotPasswordLink = this.page.locator('.orangehrm-login-forgot');
  readonly errorMessage = this.page.locator('.oxd-alert-content');

  constructor(page: Page) {
    super(page);
  }

  async navigateToLogin() {
    await this.page.goto('/');
    await this.waitForLoadState();
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async assertLoginSuccess() {
    await expect(this.page).toHaveURL(/.*dashboard/);
    await expect(this.page.locator('.oxd-topbar-header-breadcrumb')).toBeVisible();
  }

  async assertLoginError() {
    await expect(this.errorMessage).toBeVisible();
  }

  async gotoForgotPassword() {
    await this.forgotPasswordLink.click();
  }
}