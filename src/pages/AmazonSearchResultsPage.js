/**
 * Page Object – Amazon Search Results Page
 *
 * Encapsulates locators and actions for /s?k=<query> results pages.
 * All CSS selectors were verified live via Playwright MCP on 2026-12-23.
 */

class AmazonSearchResultsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // ── Locators ──────────────────────────────────────────────────────────

    /** Span holding the search keyword in the results heading */
    this.keywordInHeading  = page.locator('span.a-color-state.a-text-bold').first();

    /** Every individual search result card */
    this.resultCards       = page.locator('[data-component-type="s-search-result"]');

    /** Product title <span> inside every card */
    this.productTitles     = page.locator('h2.a-size-mini a.a-link-normal span');

    /** Product title <a> (link) inside every card */
    this.productTitleLinks = page.locator('h2.a-size-mini a.a-link-normal');

    /** Sort-by <select> */
    this.sortDropdown      = page.locator('[id="s-result-sort-select"]');

    /** Next-page link in pagination */
    this.nextPageBtn       = page.locator('.s-pagination-next');

    /** "Best Seller" badge */
    this.bestSellerBadge   = page.locator('.a-badge-label-inner[aria-label="Best Seller"]');
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /**
   * Navigate directly to a search results URL.
   * @param {string} keyword
   */
  async gotoSearch(keyword) {
    await this.page.goto(
      `https://www.amazon.com/s?k=${encodeURIComponent(keyword)}`,
      { waitUntil: 'domcontentloaded' }
    );
  }

  /**
   * Returns every visible product title text on the current page.
   * @returns {Promise<string[]>}
   */
  async getAllTitles() {
    return this.productTitles.allTextContents();
  }

  /**
   * Returns the text of the nth result card title (0-indexed).
   * @param {number} index
   * @returns {Promise<string>}
   */
  async getTitleAt(index) {
    return (await this.productTitles.nth(index).textContent()) ?? '';
  }

  /**
   * Returns the href of the nth result card link (0-indexed).
   * @param {number} index
   * @returns {Promise<string | null>}
   */
  async getLinkHrefAt(index) {
    return this.productTitleLinks.nth(index).getAttribute('href');
  }

  /** Clicks the first product title link. */
  async clickFirstResult() {
    await this.productTitleLinks.first().click();
  }

  /** Returns the number of result cards currently rendered. */
  async getResultCount() {
    return this.resultCards.count();
  }
}

module.exports = { AmazonSearchResultsPage };
