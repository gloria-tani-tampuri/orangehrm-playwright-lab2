import { Page, expect } from "@playwright/test";

export class LeavePage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Locators
  private get applyTab() {
    return this.page.locator('a[href="/web/index.php/leave/viewLeaveModule"]');
  }

  private get assignLeaveTab() {
    return this.page.locator('a[href="#"]').first();
  }
  private get leaveTypeDropdown() {
    return this.page.locator(".oxd-select-text");
  }

  private get fromDateInput() {
    return this.page.locator(".oxd-date-input input").first();
  }

  private get toDateInput() {
    return this.page.locator(".oxd-date-input input").nth(1);
  }

  private get applyButton() {
    return this.page.locator('button:has-text("Apply")');
  }

  private get leaveListTab() {
    return this.page.locator('a:has-text("Leave List")');
  }

  private get employeeNameSearch() {
    return this.page.locator(".oxd-autocomplete-text-input input");
  }

  private get searchButton() {
    return this.page.locator('button:has-text("Search")');
  }

  private get leaveStatus() {
    return this.page.locator(".oxd-table-cell").nth(5);
  }

  private get approveButton() {
    return this.page.locator('button:has-text("Approve")');
  }

  private get rejectButton() {
    return this.page.locator('button:has-text("Reject")');
  }

  private get myLeaveTab() {
    return this.page.locator('a:has-text("My Leave")');
  }

  // Methods
  async applyForLeave(leaveType: string, fromDate: string, toDate: string) {
    await this.applyTab.click();
    await this.assignLeaveTab.click();
    await this.leaveTypeDropdown.click();
    await this.page
      .locator(`.oxd-select-dropdown :text("${leaveType}")`)
      .click();

    await this.fromDateInput.fill(fromDate);
    await this.toDateInput.fill(toDate);

    await this.applyButton.click();
    await expect(this.page.locator(".oxd-text--toast-title")).toBeVisible();
  }

  async approveLeaveRequest(employeeName: string) {
    await this.leaveListTab.click();
    await this.employeeNameSearch.fill(employeeName);
    await this.page.keyboard.press("Enter");
    await this.searchButton.click();

    await this.page.waitForTimeout(2000);

    await this.approveButton.first().click();
    await expect(this.page.locator(".oxd-text--toast-title")).toBeVisible();
  }

  async rejectLeaveRequest(employeeName: string) {
    await this.leaveListTab.click();
    await this.employeeNameSearch.fill(employeeName);
    await this.page.keyboard.press("Enter");
    await this.searchButton.click();

    await this.page.waitForTimeout(2000);

    await this.rejectButton.first().click();
    await expect(this.page.locator(".oxd-text--toast-title")).toBeVisible();
  }

  async verifyLeaveStatus(status: string) {
    await this.myLeaveTab.click();
    await this.searchButton.click();
    await expect(this.leaveStatus).toContainText(status);
  }
}
