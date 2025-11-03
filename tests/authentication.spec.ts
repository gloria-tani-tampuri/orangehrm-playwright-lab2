import { TestUsers } from '../configs/test-users';
import { test, expect } from '../fixtures/test-fixtures';

test.describe('Authentication', () => {
  test('Valid login for Admin @smoke', async ({ loginPage, dashboardPage }) => {
    await loginPage.navigateToLogin();
    await loginPage.login(TestUsers.Admin.username, TestUsers.Admin.password);
    await dashboardPage.verifyDashboardLoaded();
  });

  test('Valid login for ESS @smoke', async ({ loginPage, dashboardPage }) => {
    await loginPage.navigateToLogin();
    await loginPage.login(TestUsers.ESS.username, TestUsers.ESS.password);
    await dashboardPage.verifyDashboardLoaded();
  });

  test('Login with invalid credentials', async ({ loginPage }) => {
    await loginPage.navigateToLogin();
    await loginPage.login('invalid', 'invalid');
    await loginPage.verifyErrorMessage('Invalid credentials');
  });

  test('Password reset flow', async ({ loginPage, page }) => {
    await loginPage.navigateToLogin();
    await loginPage.gotoForgotPassword();
    await expect(page.locator('h6:has-text("Reset Password")')).toBeVisible();
  });
});