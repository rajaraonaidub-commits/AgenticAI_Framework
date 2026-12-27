/**
 * Page Object – Amazon Product Detail Page (/dp/<ASIN>)
 *
 * Locators verified live via Playwright MCP on 2026-12-23.
 */

class AmazonProductPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // ── Locators ──────────────────────────────────────────────────────────
    this.productTitle   = page.locator('#productTitle');
    this.price          = page.locator('.a-price .a-offscreen').first();
    this.addToCartBtn   = page.locator('[id="add-to-cart-button"]');
    this.buyNowBtn      = page.locator('[id="buy-now-button"]');
    this.ratingsCount   = page.locator('[id="acrCustomerReviewText"]');
    this.starRating     = page.locator('[id="acrPopover"]');
    this.breadcrumbs    = page.locator('#wayfinding-breadcrumbs_feature_div');
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Returns the full product title text. */
  async getTitle() {
    return (await this.productTitle.textContent())?.trim() ?? '';
  }

  /** Returns the price text (e.g. "$249.00"). */
  async getPrice() {
    return (await this.price.textContent())?.trim() ?? '';
  }
}

module.exports = { AmazonProductPage };
