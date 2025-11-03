import { Page } from "@playwright/test";

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

 async goto() {
  await this.page.goto("https://opensource-demo.orangehrmlive.com/");
}

  // resilient selector strategy: try a list of selectors until one matches
  private async fillIfExists(selectors: string[], value: string) {
    for (const sel of selectors) {
      const locator = this.page.locator(sel);
      if ((await locator.count()) > 0) {
        await locator.fill(value);
        return true;
      }
    }
    return false;
  }

  async login(username: string, password: string) {
    // common username selectors
    await this.fillIfExists(
      [
        "#txtUsername",
        'input[name="username"]',
        'input[placeholder*="Username"]',
        'input[type="text"]',
      ],
      username
    );
    // common password selectors
    await this.fillIfExists(
      [
        "#txtPassword",
        'input[name="password"]',
        'input[placeholder*="Password"]',
        'input[type="password"]',
      ],
      password
    );

    // submit - try common buttons
    const submitSelectors = [
      'button[type="submit"]',
      "input#btnLogin",
      'button:has-text("Login")',
      'button:has-text("Sign in")',
    ];
    let submitted = false;
    for (const sel of submitSelectors) {
      const btn = this.page.locator(sel);
      if ((await btn.count()) > 0) {
        try {
          await Promise.all([
            // navigation or load state may happen
            this.page.waitForLoadState("networkidle").catch(() => {}),
            btn.first().click(),
          ]);
          submitted = true;
          break;
        } catch {
          // ignore and try next
        }
      }
    }

    if (!submitted) {
      // fallback: press Enter on password field and wait a bit
      await Promise.all([
        this.page.waitForLoadState("networkidle").catch(() => {}),
        this.page.keyboard.press("Enter"),
      ]);
    }

    // final fallback: attempt to submit the containing form via DOM API
    try {
      await Promise.all([
        this.page.waitForLoadState("networkidle").catch(() => {}),
        this.page.evaluate(() => {
          const f = document.querySelector("form");
          if (f) {
            // requestSubmit if available to trigger form validation handlers
            // @ts-ignore
            if (typeof (f as any).requestSubmit === "function")
              (f as any).requestSubmit();
            else (f as any).submit();
          }
        }),
      ]);
    } catch {
      // noop
    }
  }
}
