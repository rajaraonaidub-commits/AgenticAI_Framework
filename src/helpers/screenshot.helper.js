/**
 * Screenshot helper.
 *
 * Saves screenshots to the /screenshots directory with a consistent
 * naming convention: screenshots/<suite>/<testName>-<timestamp>.png
 */

const path = require('path');

const SCREENSHOTS_DIR = path.resolve(__dirname, '../../screenshots');

/**
 * Takes a full-viewport screenshot and saves it under /screenshots.
 *
 * @param {import('@playwright/test').Page} page
 * @param {string} suite    - Subfolder name, e.g. 'amazon'
 * @param {string} testName - Descriptive name, e.g. 'iphone-search-results'
 * @returns {Promise<string>} Absolute path of the saved file
 */
async function captureScreenshot(page, suite, testName) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename  = `${testName}-${timestamp}.png`;
  const filePath  = path.join(SCREENSHOTS_DIR, suite, filename);

  await page.screenshot({ path: filePath, fullPage: false });
  console.log(`Screenshot saved: ${filePath}`);
  return filePath;
}

module.exports = { captureScreenshot };
