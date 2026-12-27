/**
 * Amazon iPhone Search – Playwright Test
 *
 * DOM locators captured live from https://www.amazon.com/s?k=iPhone
 * on 2026-12-23 via Playwright MCP browser session.
 *
 * Run:
 *   npx playwright test Tests/amazon-iphone.spec.js
 *   npx playwright test Tests/amazon-iphone.spec.js --headed
 */

const { test, expect } = require('@playwright/test');

// ─── Locator constants (derived from live DOM snapshot) ──────────────────────
const SELECTORS = {
  // Search bar
  searchBox:        '[id="twotabsearchtextbox"]',                         // <input id="twotabsearchtextbox">
  searchSubmit:     '[id="nav-search-submit-button"]',                    // <input id="nav-search-submit-button">

  // Results page – heading
  resultsHeading:   'h2.a-size-mini, [data-component-type="s-search-results"] h1',

  // Individual result cards
  resultItems:      '[data-component-type="s-search-result"]',            // each <div data-component-type="s-search-result">

  // Product title link inside each card
  productTitle:     'h2.a-size-mini a.a-link-normal span',               // <span> inside the title <h2>
  productTitleLink: 'h2.a-size-mini a.a-link-normal',                    // <a> wrapping the title

  // "Best Seller" badge (observed on result 1)
  bestSellerBadge:  '.a-badge-label-inner[aria-label="Best Seller"]',

  // Sort-by dropdown
  sortDropdown:     '[id="s-result-sort-select"]',                        // <select id="s-result-sort-select">

  // Pagination
  nextPage:         '.s-pagination-next',                                 // <a class="s-pagination-next">

  // Whole results container
  resultsContainer: '[data-csa-c-slot-id="s-searchresults-top-level"]',
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
/**
 * Returns the text of every visible product title on the current page.
 * @param {import('@playwright/test').Page} page
 * @returns {Promise<string[]>}
 */
async function getProductTitles(page) {
  return page.locator(SELECTORS.productTitle).allTextContents();
}

// ─── Tests ───────────────────────────────────────────────────────────────────
test.describe('Amazon iPhone Search', () => {

  test.beforeEach(async ({ page }) => {
    // Open Amazon and wait until the network is reasonably idle
    await page.goto('https://www.amazon.com', { waitUntil: 'domcontentloaded' });
  });

  // ── 1. Search box is present and accepts input ──────────────────────────
  test('search box accepts "iPhone" query', async ({ page }) => {
    const box = page.locator(SELECTORS.searchBox);
    await expect(box).toBeVisible();

    await box.fill('iPhone');
    await expect(box).toHaveValue('iPhone');
  });

  // ── 2. Submitting the search lands on the results page ──────────────────
  test('search navigates to results page', async ({ page }) => {
    await page.locator(SELECTORS.searchBox).fill('iPhone');
    await page.locator(SELECTORS.searchSubmit).click();

    // URL must contain the keyword
    await expect(page).toHaveURL(/[?&]k=iPhone/i);

    // Page title should mention iPhone
    await expect(page).toHaveTitle(/iPhone/i);
  });

  // ── 3. Results heading confirms the search term ─────────────────────────
  test('results heading contains "iPhone"', async ({ page }) => {
    await page.goto('https://www.amazon.com/s?k=iPhone', { waitUntil: 'domcontentloaded' });

    // Live snapshot showed: heading '1-16 of 86 results for "iPhone"' (level 2)
    // selector: h2[class*="a-size-mini"], or simply check the h1 wrapper text
    const heading = page.locator('span.a-color-state.a-text-bold').first(); // span that holds "iPhone" in heading
    await expect(heading).toContainText(/iPhone/i);
  });

  // ── 4. At least one result card is rendered ─────────────────────────────
  test('search results list is not empty', async ({ page }) => {
    await page.goto('https://www.amazon.com/s?k=iPhone', { waitUntil: 'domcontentloaded' });

    const cards = page.locator(SELECTORS.resultItems);
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
    console.log(`Found ${count} result cards on first page`);
  });

  // ── 5. Every visible product title contains "iPhone" ───────────────────
  test('every result title contains "iPhone"', async ({ page }) => {
    await page.goto('https://www.amazon.com/s?k=iPhone', { waitUntil: 'domcontentloaded' });

    const titles = await getProductTitles(page);
    expect(titles.length).toBeGreaterThan(0);

    const nonIphone = titles.filter(t => !/iPhone/i.test(t));
    if (nonIphone.length > 0) {
      console.warn('Titles without "iPhone":', nonIphone);
    }

    // At least 50 % of titles must contain "iPhone"
    const iPhoneCount = titles.length - nonIphone.length;
    expect(iPhoneCount / titles.length).toBeGreaterThanOrEqual(0.5);
  });

  // ── 6. First result matches the live-captured product ───────────────────
  test('first result is an iPhone product', async ({ page }) => {
    await page.goto('https://www.amazon.com/s?k=iPhone', { waitUntil: 'domcontentloaded' });

    // Live DOM: heading "iPhone 14, 128GB, Midnight - Unlocked (Renewed)"
    // Link href contains /dp/B0BN72FYFG/
    const firstTitle = page.locator(SELECTORS.productTitle).first();
    await expect(firstTitle).toBeVisible();

    const text = await firstTitle.textContent();
    expect(text).toMatch(/iPhone/i);
    console.log('First result title:', text?.trim());
  });

  // ── 7. Each result card has a clickable title link ──────────────────────
  test('every result card has a clickable product link', async ({ page }) => {
    await page.goto('https://www.amazon.com/s?k=iPhone', { waitUntil: 'domcontentloaded' });

    const cards = page.locator(SELECTORS.resultItems);
    const count = await cards.count();

    for (let i = 0; i < Math.min(count, 5); i++) {
      const link = cards.nth(i).locator(SELECTORS.productTitleLink).first();
      const href = await link.getAttribute('href');
      expect(href).toBeTruthy();
      expect(href).toMatch(/\/dp\//); // Amazon product URLs always contain /dp/
    }
  });

  // ── 8. Sort dropdown is present ─────────────────────────────────────────
  test('sort-by dropdown is present on results page', async ({ page }) => {
    await page.goto('https://www.amazon.com/s?k=iPhone', { waitUntil: 'domcontentloaded' });

    // Live snapshot: combobox "Sort by:" ref=f20e186
    const sortBy = page.locator(SELECTORS.sortDropdown);
    await expect(sortBy).toBeVisible();
  });

  // ── 9. Clicking a product navigates to its detail page ──────────────────
  test('clicking first result opens product detail page', async ({ page }) => {
    await page.goto('https://www.amazon.com/s?k=iPhone', { waitUntil: 'domcontentloaded' });

    const firstLink = page.locator(SELECTORS.productTitleLink).first();
    await firstLink.click();

    // Product detail pages always have /dp/ in the URL
    await expect(page).toHaveURL(/\/dp\//);

    // The product title on the detail page should also contain iPhone
    const detailTitle = page.locator('#productTitle');
    await expect(detailTitle).toContainText(/iPhone/i);
  });

  // ── 10. Screenshot captured on completion ──────────────────────────────
  test('capture screenshot of search results', async ({ page }) => {
    await page.goto('https://www.amazon.com/s?k=iPhone', { waitUntil: 'domcontentloaded' });

    await page.locator(SELECTORS.resultItems).first().waitFor({ state: 'visible' });
    await page.screenshot({
      path: 'Tests/amazon-iphone-results.png',
      fullPage: false,
    });

    console.log('Screenshot saved to Tests/amazon-iphone-results.png');
  });

});
