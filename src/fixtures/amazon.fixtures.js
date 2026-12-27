/**
 * Playwright fixtures for Amazon tests.
 *
 * Extends the base `test` object with pre-constructed page objects so
 * individual tests receive them directly — no manual `new` calls needed.
 *
 * Usage in a test file:
 *   const { test, expect } = require('../../src/fixtures/amazon.fixtures');
 */

const { test: base, expect } = require('@playwright/test');
const { AmazonHomePage }          = require('../pages/AmazonHomePage');
const { AmazonSearchResultsPage } = require('../pages/AmazonSearchResultsPage');
const { AmazonProductPage }       = require('../pages/AmazonProductPage');

const test = base.extend({
  /** Navigates to amazon.com before the test body runs. */
  homePage: async ({ page }, use) => {
    const homePage = new AmazonHomePage(page);
    await homePage.goto();
    await use(homePage);
  },

  /** Provides the search results page object (no automatic navigation). */
  searchResultsPage: async ({ page }, use) => {
    await use(new AmazonSearchResultsPage(page));
  },

  /** Provides the product detail page object (no automatic navigation). */
  productPage: async ({ page }, use) => {
    await use(new AmazonProductPage(page));
  },
});

module.exports = { test, expect };
