// tests/employee-management.spec.ts
import { test, expect } from "../fixtures/test-fixtures";
import { TestUsers } from "../configs/test-users";
import { TestDataGenerator } from "../utils/test-data-generator";

test.describe("Employee Management @employee", () => {
  let employeeData: any;

  test.beforeEach(() => {
    employeeData = TestDataGenerator.generateEmployeeData();
  });

  test("Add new employee with photo upload", async ({
    loginPage,
    dashboardPage,
    employeePage,
  }) => {
    // Admin login
    await loginPage.navigateToLogin();
    await loginPage.login(TestUsers.Admin.username, TestUsers.Admin.password);
    await dashboardPage.verifyDashboardLoaded();

    // Add employee
    await employeePage.navigateToPIM();
    await employeePage.addNewEmployee(
      employeeData.firstName,
      employeeData.lastName,
      employeeData.employeeId,
      "C:\\Users\\GloriaTampuri\\Downloads\\avatar Image.jng"
    );

    // // Verify employee in list
    // await employeePage.verifyEmployeeInList(employeeData.firstName, employeeData.lastName);
  });

  test("Complete employee CRUD flow", async ({
    loginPage,
    dashboardPage,
    employeePage,
  }) => {
    const employeeData = TestDataGenerator.generateEmployeeData();
    const jobDetails = TestDataGenerator.generateJobDetails();

    await loginPage.navigateToLogin();
    await loginPage.login(TestUsers.Admin.username, TestUsers.Admin.password);
    await dashboardPage.verifyDashboardLoaded();

    // Create employee
    await employeePage.navigateToPIM();
    await employeePage.addNewEmployee(
      employeeData.firstName,
      employeeData.lastName,
      employeeData.employeeId
    );
    await employeePage.navigateToPIM();

 
   await employeePage.searchEmployee(
      `${employeeData.firstName} ${employeeData.lastName}`
    );

    await employeePage.verifyEmployeeInList(
      employeeData.firstName,
      employeeData.lastName
    );

    // Edit job details
    // await employeePage.editEmployeeJobDetails(
    //   employeeData.firstName,
    //   employeeData.lastName,
    //   jobDetails.jobTitle
    // );

    // Delete employee
    await employeePage.deleteEmployee(
      employeeData.firstName,
      employeeData.lastName
    );
    
    await employeePage.verifyEmployeeNotInList(
      employeeData.firstName,
      employeeData.lastName
    );
  });
});
