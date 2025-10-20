import { test, expect } from '../fixtures/fixtures';
import { TestUsers } from '../fixtures/test-users';

test.describe('Authentication @smoke', () => {
  test('Valid login for Admin', async ({ loginPage, dashboardPage }) => {
    await loginPage.navigateToLogin();
    await loginPage.login(TestUsers.Admin.username, TestUsers.Admin.password);
    await loginPage.assertLoginSuccess();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('Login with invalid credentials', async ({ loginPage }) => {
    await loginPage.navigateToLogin();
    await loginPage.login('invalid', 'invalid');
    await loginPage.assertLoginError();
  });

  test('Password reset flow', async ({ loginPage, page }) => {
    await loginPage.navigateToLogin();
    await loginPage.gotoForgotPassword();
    await expect(page).toHaveURL(/.*requestPasswordResetCode/);
    await expect(page.locator('h6:has-text("Reset Password")')).toBeVisible();
  });
});