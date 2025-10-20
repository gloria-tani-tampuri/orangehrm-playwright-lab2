import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LeavePage extends BasePage {
  readonly applyTab = this.page.locator('a:has-text("Apply")');
  readonly myLeaveTab = this.page.locator('a:has-text("My Leave")');
  readonly leaveListTab = this.page.locator('a:has-text("Leave List")');
  readonly leaveTypeDropdown = this.page.locator('.oxd-select-text:below(:text("Leave Type"))');
  readonly fromDateInput = this.page.locator('input[placeholder="yyyy-dd-mm"]').first();
  readonly toDateInput = this.page.locator('input[placeholder="yyyy-dd-mm"]').nth(1);
  readonly applyButton = this.page.locator('button[type="submit"]:has-text("Apply")');
  readonly leaveStatus = this.page.locator('.oxd-table-cell').nth(5);
  readonly actionDropdown = this.page.locator('.oxd-table-dropdown');
  readonly approveButton = this.page.locator('button:has-text("Approve")');
  readonly rejectButton = this.page.locator('button:has-text("Reject")');

  constructor(page: Page) {
    super(page);
  }

  async applyForLeave(leaveType: string, fromDate: string, toDate: string) {
    await this.applyTab.click();
    await this.leaveTypeDropdown.click();
    await this.page.locator(`.oxd-select-dropdown :text("${leaveType}")`).click();
    await this.fromDateInput.fill(fromDate);
    await this.toDateInput.fill(toDate);
    await this.applyButton.click();
  }

  async checkLeaveStatus() {
    await this.myLeaveTab.click();
    return await this.leaveStatus.textContent();
  }

  async approveLeaveRequest(employeeName: string) {
    await this.leaveListTab.click();
    await this.searchLeaveRequests(employeeName);
    await this.actionDropdown.first().click();
    await this.approveButton.click();
  }

  async rejectLeaveRequest(employeeName: string) {
    await this.leaveListTab.click();
    await this.searchLeaveRequests(employeeName);
    await this.actionDropdown.first().click();
    await this.rejectButton.click();
  }

  private async searchLeaveRequests(employeeName: string) {
    // Implementation for searching leave requests
    await this.page.locator('.oxd-autocomplete-text-input input').fill(employeeName);
    await this.page.locator('button[type="submit"]').click();
    await this.waitForLoadState();
  }
}