/**
 * Wait / retry helpers shared across tests.
 */

/**
 * Waits for a locator to have at least `minCount` items visible.
 *
 * @param {import('@playwright/test').Locator} locator
 * @param {number} minCount
 * @param {number} [timeout=10000]
 */
async function waitForMinCount(locator, minCount = 1, timeout = 10_000) {
  await locator.first().waitFor({ state: 'visible', timeout });
  const count = await locator.count();
  if (count < minCount) {
    throw new Error(`Expected at least ${minCount} items, found ${count}`);
  }
  return count;
}

module.exports = { waitForMinCount };
