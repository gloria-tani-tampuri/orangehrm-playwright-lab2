import { test, expect } from '../fixtures/fixtures';

test.describe('Visual UI Validation @visual', () => {
  test('Capture baseline screenshots', async ({ loginPage, page }) => {
    await loginPage.navigateToLogin();
    
    // Login page screenshot
    await expect(page).toHaveScreenshot('login-page.png', {
      maxDiffPixels: 100,
    });

    // Login and capture dashboard
    await loginPage.login('Admin', 'admin123');
    await expect(page.locator('.oxd-dashboard-widget')).toHaveScreenshot('dashboard-widgets.png', {
      maxDiffPixels: 100,
    });

    // Employee list
    await page.click('a:has-text("PIM")');
    await expect(page.locator('.oxd-table')).toHaveScreenshot('employee-list.png', {
      maxDiffPixels: 100,
    });
  });
});