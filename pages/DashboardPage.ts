import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  readonly adminTab = this.page.locator('a:has-text("Admin")');
  readonly pimTab = this.page.locator('a:has-text("PIM")');
  readonly leaveTab = this.page.locator('a:has-text("Leave")');
  readonly dashboardWidgets = this.page.locator('.orangehrm-dashboard-widget');
  readonly userDropdown = this.page.locator('.oxd-userdropdown-tab');
  readonly logoutLink = this.page.locator('a:has-text("Logout")');

  constructor(page: Page) {
    super(page);
  }

  async verifyDashboardLoaded() {
    await expect(this.dashboardWidgets.first()).toBeVisible();
    await expect(this.page).toHaveURL(/.*dashboard/);
  }

  async navigateToAdmin() {
    await this.adminTab.click();
    await this.waitForLoadState();
  }

  async navigateToPIM() {
    await this.pimTab.click();
    await this.waitForLoadState();
  }

  async navigateToLeave() {
    await this.leaveTab.click();
    await this.waitForLoadState();
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutLink.click();
    await this.waitForLoadState();
  }

  async verifyAdminAccess() {
    await expect(this.adminTab).toBeVisible();
  }

  async verifyNoAdminAccess() {
    await expect(this.adminTab).toBeHidden();
  }
}