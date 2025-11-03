import { Page, expect } from '@playwright/test';

export class DashboardPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Locators
  private get dashboardHeader() {
    return this.page.locator('.oxd-topbar-header-breadcrumb');
  }

  private get userDropdown() {
    return this.page.locator('.oxd-userdropdown-tab');
  }

  private get logoutLink() {
    return this.page.locator('text=Logout');
  }

  private get adminTab() {
    return this.page.locator('a[href="/web/index.php/admin/viewAdminModule"]');
  }

  private get leaveTab() {
    return this.page.locator('a[href="/web/index.php/leave/viewLeaveModule"]');
  }

  private get myInfoTab() {
    return this.page.locator('a[href="/web/index.php/pim/viewMyDetails"]');
  }

  private get dashboardWidgets() {
    return this.page.locator('.orangehrm-dashboard-widget');
  }

  // Methods
  async verifyDashboardLoaded() {
    await expect(this.dashboardHeader).toContainText('Dashboard');
    await expect(this.userDropdown).toBeVisible();
  }

  async verifyAdminAccess() {
    await expect(this.adminTab).toBeVisible();
  }

  async verifyNoAdminAccess() {
    await expect(this.adminTab).toBeHidden();
  }

  async verifyManagerAccess() {
    await expect(this.leaveTab).toBeVisible();
  }

  async navigateToAdmin() {
    await this.adminTab.click();
  }

  async navigateToLeave() {
    await this.leaveTab.click();
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutLink.click();
  }

  async verifyDashboardWidgets() {
    await expect(this.dashboardWidgets.first()).toBeVisible();
    const widgetCount = await this.dashboardWidgets.count();
    expect(widgetCount).toBeGreaterThan(0);
  }
}