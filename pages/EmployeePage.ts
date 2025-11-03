import { Page, expect } from '@playwright/test';

export class EmployeePage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Locators
  private get pimTab() {
    return this.page.locator('a[href="/web/index.php/pim/viewPimModule"]');
  }

  private get addEmployeeButton() {
    return this.page.locator('button:has-text("Add")');
  }

  private get firstNameInput() {
    return this.page.locator('input[name="firstName"]');
  }

  private get lastNameInput() {
    return this.page.locator('input[name="lastName"]');
  }

  private get employeeIdInput() {
    return this.page.locator('.oxd-input-group:has(label:has-text("Employee Id")) input');
  }

  private get saveButton() {
    return this.page.locator('button[type="submit"]');
  }

  private get photoUpload() {
    return this.page.locator('input[type="file"]');
  }

  private get successMessage() {
    return this.page.locator('.oxd-text--toast-title');
  }

  private get employeeList() {
    return this.page.locator('.oxd-table-row');
  }

  private get searchEmployeeName() {
    return this.page.locator('.oxd-form-row .oxd-grid-item:first-child input');
  }

  private get searchButton() {
    return this.page.locator('button:has-text("Search")');
  }

  private get editButton() {
    return this.page.locator('bi-pencil-fill');
  }

  private get jobTab() {
    return this.page.locator('a:has-text("Job")');
  }

  private get jobTitleDropdown() {
    return this.page.locator('.oxd-input-group:has(label:has-text("Job Title"))');
  }

  private get deleteButton() {
    return this.page.locator('.bi-trash)');
  }

  private get confirmDelete() {
    return this.page.locator('.oxd-button--label-danger');
  }

  private get personalDetailsPage(){
        return this.page.locator('.rangehrm-main-title');
  }

  // Methods
  async navigateToPIM() {
    await this.pimTab.click();
  }

  async addNewEmployee(firstName: string, lastName: string, employeeId?: string, photoPath?: string) {
    await this.addEmployeeButton.click();
    
    // if (photoPath) {
    //   await this.photoUpload.setInputFiles("/assets/avatar Image.jpg");
    // }
    
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    
    if (employeeId) {
      await this.employeeIdInput.fill(employeeId);
    }
    
    await this.saveButton.click();
    await expect(this.successMessage).toBeVisible();
  }

  async searchEmployee(name: string) {
    await this.searchEmployeeName.fill(name);
    await this.searchButton.click();
    await this.page.waitForTimeout(6000);
  }

  async verifyEmployeeInList(firstName: string, lastName: string) {
    const fullName = `${firstName} ${lastName}`;
    const employeeRow = this.employeeList.filter({ hasText: fullName });
    await expect(employeeRow).toBeVisible();
  }

  async editEmployeeJobDetails(firstName: string, lastName: string, jobTitle: string) {
    await this.searchEmployee(`${firstName} ${lastName}`);
    await this.editButton.first().click();
    await this.jobTab.click();
    await this.jobTitleDropdown.click();
    await this.page.locator(`.oxd-select-dropdown :text("${jobTitle}")`).click();
    await this.saveButton.click();
    await expect(this.successMessage).toBeVisible();
  }

  async deleteEmployee(firstName: string, lastName: string) {
    await this.searchEmployee(`${firstName} ${lastName}`);
    await this.deleteButton.first().click();
    await this.confirmDelete.click();
    await expect(this.successMessage).toBeVisible();
  }

  async verifyEmployeeNotInList(firstName: string, lastName: string) {
    await this.searchEmployee(`${firstName} ${lastName}`);
    await expect(this.employeeList).toHaveCount(0);
  }
}