import { test, expect } from './../fixtures/fixtures';
import { TestUsers } from '../fixtures/test-users';
import { TestDataGenerator } from '../utils/test-data';

test.describe('Employee Management @regression @employee', () => {
  let employeeData: any;

  test.beforeEach(() => {
    employeeData = TestDataGenerator.generateEmployeeData();
  });

  test('Add new employee with photo upload', async ({ loginPage, dashboardPage, employeePage }) => {
    // Login as Admin
    await loginPage.navigateToLogin();
    await loginPage.login(TestUsers.Admin.username, TestUsers.Admin.password);
    
    // Navigate to Employee Management
    await dashboardPage.navigateToPIM();
    await employeePage.gotoAddEmployee();
    
    // Add employee
    await employeePage.addNewEmployee(employeeData.firstName, employeeData.lastName, employeeData.employeeId);
    await expect(employeePage.successToast).toBeVisible();
    
    // Verify employee in list
    await employeePage.searchEmployee(`${employeeData.firstName} ${employeeData.lastName}`);
    await employeePage.verifyEmployeeInList(`${employeeData.firstName} ${employeeData.lastName}`);
  });

  test('Edit employee job details', async ({ loginPage, dashboardPage, employeePage }) => {
    await loginPage.navigateToLogin();
    await loginPage.login(TestUsers.Admin.username, TestUsers.Admin.password);
    
    await dashboardPage.navigateToPIM();
    await employeePage.searchEmployee('John Smith');
    await employeePage.editEmployeeJobDetails('Software Engineer');
    
    await expect(employeePage.successToast).toBeVisible();
  });

  test('Delete employee record', async ({ loginPage, dashboardPage, employeePage }) => {
    await loginPage.navigateToLogin();
    await loginPage.login(TestUsers.Admin.username, TestUsers.Admin.password);
    
    await dashboardPage.navigateToPIM();
    await employeePage.searchEmployee('Test Employee');
    await employeePage.deleteEmployee();
    
    await employeePage.verifyEmployeeDeleted();
  });
});