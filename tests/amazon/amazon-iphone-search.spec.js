/**
 * Amazon – iPhone Search Tests
 *
 * Suite: amazon/amazon-iphone-search.spec.js
 *
 * Uses the Page Object Model (POM) and shared fixtures.
 * DOM locators captured live via Playwright MCP on 2026-12-23.
 *
 * Run:
 *   npx playwright test tests/amazon/amazon-iphone-search.spec.js
 *   npx playwright test tests/amazon/amazon-iphone-search.spec.js --headed
 */

const { test, expect }       = require('../../src/fixtures/amazon.fixtures');
const { AMAZON }             = require('../../src/data/amazon.data');
const { captureScreenshot }  = require('../../src/helpers/screenshot.helper');
const { waitForMinCount }    = require('../../src/helpers/wait.helper');

const KW = AMAZON.search.iphone.keyword; // 'iPhone'

// ─────────────────────────────────────────────────────────────────────────────
test.describe('Amazon – iPhone Search', () => {

  // ── 1. Search box ──────────────────────────────────────────────────────────
  test('search box is visible and accepts the keyword', async ({ homePage }) => {
    await expect(homePage.searchBox).toBeVisible();
    await homePage.searchBox.fill(KW);
    await expect(homePage.searchBox).toHaveValue(KW);
  });

  // ── 2. Navigation to results page ─────────────────────────────────────────
  test('submitting search navigates to results page', async ({ homePage, page }) => {
    await homePage.searchFor(KW);

    await expect(page).toHaveURL(/[?&]k=iPhone/i);
    await expect(page).toHaveTitle(/iPhone/i);
  });

  // ── 3. Results heading ─────────────────────────────────────────────────────
  test('results heading contains the keyword', async ({ searchResultsPage, page }) => {
    await searchResultsPage.gotoSearch(KW);

    // Live DOM: span.a-color-state.a-text-bold → '"iPhone"'
    await expect(searchResultsPage.keywordInHeading).toContainText(/iPhone/i);
  });

  // ── 4. Result cards rendered ───────────────────────────────────────────────
  test('results page renders at least one product card', async ({ searchResultsPage }) => {
    await searchResultsPage.gotoSearch(KW);

    const count = await waitForMinCount(
      searchResultsPage.resultCards,
      AMAZON.search.iphone.minResultCount
    );
    expect(count).toBeGreaterThan(0);
    console.log(`Found ${count} result cards`);
  });

  // ── 5. Titles contain "iPhone" ─────────────────────────────────────────────
  test('majority of product titles contain "iPhone"', async ({ searchResultsPage }) => {
    await searchResultsPage.gotoSearch(KW);

    const titles    = await searchResultsPage.getAllTitles();
    expect(titles.length).toBeGreaterThan(0);

    const withKw    = titles.filter(t => /iPhone/i.test(t));
    const ratio     = withKw.length / titles.length;

    console.log(`${withKw.length}/${titles.length} titles contain "iPhone"`);
    expect(ratio).toBeGreaterThanOrEqual(0.5);
  });

  // ── 6. First result title ──────────────────────────────────────────────────
  test('first result title contains "iPhone"', async ({ searchResultsPage }) => {
    await searchResultsPage.gotoSearch(KW);

    await expect(searchResultsPage.productTitles.first()).toBeVisible();
    const firstTitle = await searchResultsPage.getTitleAt(0);

    console.log('First result title:', firstTitle.trim());
    expect(firstTitle).toMatch(/iPhone/i);
  });

  // ── 7. Product links are valid ─────────────────────────────────────────────
  test('first five result cards have valid /dp/ product links', async ({ searchResultsPage }) => {
    await searchResultsPage.gotoSearch(KW);

    const count = await searchResultsPage.getResultCount();
    const check  = Math.min(count, 5);

    for (let i = 0; i < check; i++) {
      const href = await searchResultsPage.getLinkHrefAt(i);
      expect(href).toBeTruthy();
      expect(href).toMatch(/\/dp\//);
    }
  });

  // ── 8. Sort dropdown ───────────────────────────────────────────────────────
  test('sort-by dropdown is present on results page', async ({ searchResultsPage }) => {
    await searchResultsPage.gotoSearch(KW);

    // Live snapshot ref=f20e186 → <select id="s-result-sort-select">
    await expect(searchResultsPage.sortDropdown).toBeVisible();
  });

  // ── 9. Click-through to product detail ────────────────────────────────────
  test('clicking first result opens a product detail page with "iPhone" in title', async ({
    searchResultsPage,
    productPage,
    page,
  }) => {
    await searchResultsPage.gotoSearch(KW);
    await searchResultsPage.clickFirstResult();

    await expect(page).toHaveURL(/\/dp\//);

    // #productTitle is the h1 on every Amazon product page
    await expect(productPage.productTitle).toContainText(/iPhone/i);

    const title = await productPage.getTitle();
    console.log('Product detail title:', title);
  });

  // ── 10. Screenshot ─────────────────────────────────────────────────────────
  test('capture screenshot of search results', async ({ searchResultsPage, page }) => {
    await searchResultsPage.gotoSearch(KW);
    await waitForMinCount(searchResultsPage.resultCards, 1);

    await captureScreenshot(page, 'amazon', 'iphone-search-results');
  });

});
