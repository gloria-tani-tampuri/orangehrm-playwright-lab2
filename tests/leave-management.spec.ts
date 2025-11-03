import { TestUsers } from '../configs/test-users';
import { test, expect } from '../fixtures/test-fixtures';
import { TestDataGenerator } from '../utils/test-data-generator';

test.describe('Leave Management @leave', () => {
  test('ESS applies for leave and Manager approves', async ({ 
    loginPage, 
    dashboardPage, 
    leavePage 
  }) => {
    const leaveData = TestDataGenerator.generateLeaveData();

    // ESS applies for leave
    await loginPage.navigateToLogin();
    await loginPage.login(TestUsers.ESS.username, TestUsers.ESS.password);
    await dashboardPage.verifyDashboardLoaded();
    
    await leavePage.applyForLeave("vacation", "2025-5-12", "");
    await dashboardPage.logout();

    // Manager approves leave
    await loginPage.login(TestUsers.Manager.username, TestUsers.Manager.password);
    await dashboardPage.verifyDashboardLoaded();
    
    await leavePage.approveLeaveRequest(`${TestUsers.ESS.username.split('.')[0]} ${TestUsers.ESS.username.split('.')[1]}`);
    await dashboardPage.logout();

    // ESS verifies leave status
    await loginPage.login(TestUsers.ESS.username, TestUsers.ESS.password);
    await leavePage.verifyLeaveStatus('Approved');
  });

  test('Complete leave workflow with rejection', async ({ 
    loginPage, 
    dashboardPage, 
    leavePage 
  }) => {
    const leaveData = TestDataGenerator.generateLeaveData();

    // ESS applies for leave
    await loginPage.navigateToLogin();
    await loginPage.login(TestUsers.ESS.username, TestUsers.ESS.password);
    await dashboardPage.verifyDashboardLoaded();
    
    await leavePage.applyForLeave('Sick Leave', leaveData.fromDate, leaveData.toDate);
    await dashboardPage.logout();

    // Manager rejects leave
    await loginPage.login(TestUsers.Manager.username, TestUsers.Manager.password);
    await dashboardPage.verifyDashboardLoaded();
    
    await leavePage.rejectLeaveRequest(`${TestUsers.ESS.username.split('.')[0]} ${TestUsers.ESS.username.split('.')[1]}`);
    await dashboardPage.logout();

    // ESS verifies leave status
    await loginPage.login(TestUsers.ESS.username, TestUsers.ESS.password);
    await leavePage.verifyLeaveStatus('Rejected');
  });
});