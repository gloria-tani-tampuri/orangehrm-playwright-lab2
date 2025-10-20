import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class EmployeePage extends BasePage {
  readonly addEmployeeButton = this.page.locator('button:has-text("Add")');
  readonly employeeListTab = this.page.locator('a:has-text("Employee List")');
  readonly firstNameInput = this.page.locator('input[name="firstName"]');
  readonly lastNameInput = this.page.locator('input[name="lastName"]');
  readonly employeeIdInput = this.page.locator('.oxd-grid-item:has(input)').nth(4);
  readonly saveButton = this.page.locator('button[type="submit"]');
  readonly photoUpload = this.page.locator('input[type="file"]');
  readonly successToast = this.page.locator('.oxd-toast-content');
  readonly searchEmployeeName = this.page.locator('.oxd-input:below(:text("Employee Name"))');
  readonly searchButton = this.page.locator('button[type="submit"]:has-text("Search")');
  readonly searchResults = this.page.locator('.oxd-table-row');
  readonly editButton = this.page.locator('button:has-text("Edit")');
  readonly jobTitleDropdown = this.page.locator('.oxd-select-text:below(:text("Job Title"))');
  readonly deleteButton = this.page.locator('button:has-text("Delete")');
  readonly confirmDeleteButton = this.page.locator('.oxd-button--label-danger');

  constructor(page: Page) {
    super(page);
  }

  async gotoAddEmployee() {
    await this.addEmployeeButton.click();
    await this.waitForLoadState();
  }

  async addNewEmployee(firstName: string, lastName: string, employeeId?: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    
    if (employeeId) {
      await this.employeeIdInput.fill(employeeId);
    }
    
    await this.saveButton.click();
    await this.waitForLoadState();
  }

  async uploadEmployeePhoto(filePath: string) {
    await this.photoUpload.setInputFiles(filePath);
    await this.page.locator('button:has-text("Save")').click();
  }

  async searchEmployee(name: string) {
    await this.employeeListTab.click();
    await this.searchEmployeeName.fill(name);
    await this.searchButton.click();
    await this.waitForLoadState();
  }

  async verifyEmployeeInList(name: string) {
    await expect(this.searchResults.filter({ hasText: name })).toBeVisible();
  }

  async editEmployeeJobDetails(jobTitle: string) {
    await this.editButton.first().click();
    await this.jobTitleDropdown.click();
    await this.page.locator(`.oxd-select-dropdown :text("${jobTitle}")`).click();
    await this.saveButton.click();
  }

  async deleteEmployee() {
    await this.deleteButton.first().click();
    await this.confirmDeleteButton.click();
    await this.waitForLoadState();
  }

  async verifyEmployeeDeleted() {
    await expect(this.searchResults).toHaveCount(0);
  }
}