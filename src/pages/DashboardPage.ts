import { Page } from "@playwright/test";

export class DashboardPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async isVisible() {
    // Wait up to 10s for typical dashboard indicators:
    const timeout = 10000;

    try {
      await this.page
        .locator("text=Dashboard")
        .first()
        .waitFor({ state: "visible", timeout });
      return true;
    } catch {}

    // 2) navigation URL change away from login
    try {
      await this.page.waitForLoadState("networkidle", { timeout });
      const url = this.page.url();
      if (!/login|auth|signin/i.test(url)) return true;
    } catch {}

    // 3) presence of top navigation or dashboard widget container
    try {
      await this.page
        .locator("nav")
        .first()
        .waitFor({ state: "visible", timeout: 3000 });
      return true;
    } catch {}

    return false;
  }
}
