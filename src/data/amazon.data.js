/**
 * Test data for Amazon tests.
 * Keeping data separate from test logic makes it easy to extend searches
 * without touching any page or test file.
 */

const AMAZON = {
  baseUrl: 'https://www.amazon.com',

  search: {
    iphone: {
      keyword:          'iPhone',
      expectedUrlParam: 'k=iPhone',
      minResultCount:   1,
      // Live-captured first result (session 2026-12-23)
      firstResult: {
        title:  'iPhone 14, 128GB, Midnight - Unlocked (Renewed)',
        asin:   'B0BN72FYFG',
        rating: '4.0',
      },
    },
  },
};

module.exports = { AMAZON };
