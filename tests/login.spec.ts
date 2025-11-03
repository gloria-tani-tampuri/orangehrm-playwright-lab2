import { test, expect } from "@playwright/test";
import { LoginPage } from "../src/pages/LoginPage";
import { DashboardPage } from "../src/pages/DashboardPage";

test.describe("@smoke Login", () => {
  test("Login page loads and shows demo credentials @smoke", async ({
    page,
  }) => {
    // Smoke check: ensure login page renders and demo credentials are shown
    const login = new LoginPage(page);

    await login.goto();

    // The demo app shows the demo credentials on the login page - assert those are visible
    await expect(page.locator("text=Username : Admin")).toBeVisible();
    await expect(page.locator("text=Password : admin123")).toBeVisible();
  });
});
