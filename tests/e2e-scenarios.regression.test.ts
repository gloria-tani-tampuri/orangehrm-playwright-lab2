import { test, expect } from '../fixtures/fixtures';
import { TestUsers } from '../fixtures/test-users';
import { TestDataGenerator } from '../utils/test-data';

test.describe('End-to-End Scenarios @regression', () => {
  test('Scenario A: Employee Lifecycle (Admin → ESS → Manager)', async ({ 
    loginPage, 
    dashboardPage, 
    employeePage, 
    leavePage 
  }) => {
    const employeeData = TestDataGenerator.generateEmployeeData();
    const leaveFromDate = TestDataGenerator.getFutureDate(7);
    const leaveToDate = TestDataGenerator.getFutureDate(9);

    // Step 1: Admin creates employee
    await loginPage.navigateToLogin();
    await loginPage.login(TestUsers.Admin.username, TestUsers.Admin.password);
    await dashboardPage.navigateToPIM();
    await employeePage.gotoAddEmployee();
    await employeePage.addNewEmployee(employeeData.firstName, employeeData.lastName, employeeData.employeeId);
    
    // Step 2: Verify employee created
    await employeePage.searchEmployee(`${employeeData.firstName} ${employeeData.lastName}`);
    await employeePage.verifyEmployeeInList(`${employeeData.firstName} ${employeeData.lastName}`);
    
    // Step 3: ESS applies for leave
    await dashboardPage.logout();
    await loginPage.login(employeeData.firstName.toLowerCase(), 'ess123');
    await dashboardPage.navigateToLeave();
    await leavePage.applyForLeave('Vacation', leaveFromDate, leaveToDate);
    
    // Step 4: Manager approves leave
    await dashboardPage.logout();
    await loginPage.login(TestUsers.Manager.username, TestUsers.Manager.password);
    await dashboardPage.navigateToLeave();
    await leavePage.approveLeaveRequest(`${employeeData.firstName} ${employeeData.lastName}`);
    
    // Step 5: ESS verifies leave status
    await dashboardPage.logout();
    await loginPage.login(employeeData.firstName.toLowerCase(), 'ess123');
    await dashboardPage.navigateToLeave();
    const leaveStatus = await leavePage.checkLeaveStatus();
    
    expect(leaveStatus).toContain('Approved');
  });

  test('Scenario B: Multi-Role Access Validation', async ({ loginPage, dashboardPage }) => {
    // Admin access
    await loginPage.navigateToLogin();
    await loginPage.login(TestUsers.Admin.username, TestUsers.Admin.password);
    await dashboardPage.verifyAdminAccess();
    await dashboardPage.logout();

    // ESS access - no Admin tab
    await loginPage.login(TestUsers.ESS.username, TestUsers.ESS.password);
    await dashboardPage.verifyNoAdminAccess();
    await dashboardPage.logout();

    // Manager access
    await loginPage.login(TestUsers.Manager.username, TestUsers.Manager.password);
    await dashboardPage.verifyAdminAccess();
  });
});