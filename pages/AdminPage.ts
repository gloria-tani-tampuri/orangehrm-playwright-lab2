import { Page, expect } from '@playwright/test';

export class AdminPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Locators
  private get adminHeader() {
    return this.page.locator('.oxd-topbar-header-breadcrumb', { hasText: 'Admin' });
  }

  private get userManagementTab() {
    return this.page.locator('.oxd-topbar-body-nav-tab:has-text("User Management")');
  }

  private get usersTab() {
    return this.page.locator('.oxd-topbar-body-nav-tab-link:has-text("Users")');
  }

  // Methods
  async verifyAdminPageLoaded() {
    await expect(this.adminHeader).toBeVisible();
  }

  async navigateToUserManagement() {
    await this.userManagementTab.click();
    await this.usersTab.click();
  }
}