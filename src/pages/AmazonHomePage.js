/**
 * Page Object – Amazon Home Page
 *
 * Encapsulates locators and actions for amazon.com home page.
 * Locators verified live via Playwright MCP on 2026-12-23.
 */

class AmazonHomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // ── Locators ──────────────────────────────────────────────────────────
    this.searchBox    = page.locator('[id="twotabsearchtextbox"]');
    this.searchButton = page.locator('[id="nav-search-submit-button"]');
    this.navLogo      = page.locator('[id="nav-logo-sprites"]');
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  async goto() {
    await this.page.goto('https://www.amazon.com', { waitUntil: 'domcontentloaded' });
  }

  /**
   * Types a keyword into the search box and submits.
   * @param {string} keyword
   */
  async searchFor(keyword) {
    await this.searchBox.fill(keyword);
    await this.searchButton.click();
  }
}

module.exports = { AmazonHomePage };
