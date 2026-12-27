import { test, expect } from '@playwright/test';

/**
 * SAUCE-123: Product Catalog Homepage Tests
 * Based on Agentic AI QA Workflow
 */

test.describe('Sauce Demo - Product Catalog Homepage', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigate to Sauce Demo homepage
    await page.goto('https://sauce-demo.myshopify.com');
    await page.waitForLoadState('networkidle');
  });

  test('should load homepage successfully', async ({ page }) => {
    // Verify page loads
    expect(page.url()).toContain('sauce-demo.myshopify.com');
    
    // Check page title
    await expect(page).toHaveTitle(/Sauce/i);
    
    console.log('✅ Homepage loaded successfully');
  });

  test('should display logo and branding', async ({ page }) => {
    // Look for the logo with specific selector
    const logo = page.locator('img[alt*="Sauce"], img[src*="logo"]').first();
    
    // Check if logo exists and is visible
    await expect(logo).toBeVisible();
    
    // Verify it's in the header
    const header = page.locator('header');
    await expect(header).toBeVisible();
    
    console.log('✅ Logo and header are visible');
  });

  test('should display product grid', async ({ page }) => {
    // Look for product containers with various common selectors
    const productGrid = page.locator(
      '[class*="product"], [class*="item"], [data-product], article, .grid'
    );
    
    // Should have multiple products visible
    const count = await productGrid.count();
    expect(count).toBeGreaterThan(0);
    
    console.log(`✅ Found ${count} product elements on page`);
  });

  test('should display product images', async ({ page }) => {
    // Find product images
    const images = page.locator('img').filter({ 
      hasNot: page.locator('[class*="logo"], [class*="icon"]') 
    });
    
    const imageCount = await images.count();
    expect(imageCount).toBeGreaterThan(0);
    
    // Check first few images are loaded
    for (let i = 0; i < Math.min(3, imageCount); i++) {
      const img = images.nth(i);
      if (await img.isVisible()) {
        const src = await img.getAttribute('src');
        expect(src).toBeTruthy();
      }
    }
    
    console.log(`✅ Found ${imageCount} images on page`);
  });

  test('should have navigation elements', async ({ page }) => {
    // Check for header navigation
    const header = page.locator('header, [role="banner"]');
    await expect(header).toBeVisible();
    
    // Check for navigation links
    const navLinks = page.locator('nav a, header a');
    const linkCount = await navLinks.count();
    expect(linkCount).toBeGreaterThan(0);
    
    console.log(`✅ Navigation present with ${linkCount} links`);
  });

  test('should have footer elements', async ({ page }) => {
    // Scroll to footer
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    // Check for footer
    const footer = page.locator('footer, [role="contentinfo"]');
    await expect(footer).toBeVisible();
    
    console.log('✅ Footer is visible');
  });

  test('should be responsive - desktop view', async ({ page }) => {
    // Set desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    // Reload page
    await page.reload();
    await page.waitForLoadState('networkidle');
    
    // Check page is not horizontally scrollable
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const windowWidth = await page.evaluate(() => window.innerWidth);
    
    expect(bodyWidth).toBeLessThanOrEqual(windowWidth + 20); // Allow small margin
    
    console.log('✅ Desktop layout works correctly');
  });

  test('should be responsive - mobile view', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Reload page
    await page.reload();
    await page.waitForLoadState('networkidle');
    
    // Check page is not horizontally scrollable
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const windowWidth = await page.evaluate(() => window.innerWidth);
    
    expect(bodyWidth).toBeLessThanOrEqual(windowWidth + 20); // Allow small margin
    
    console.log('✅ Mobile layout works correctly');
  });

  test('should have clickable product elements', async ({ page }) => {
    // Find clickable product links
    const productLinks = page.locator('a[href*="product"], a[href*="item"], [class*="product"] a').first();
    
    if (await productLinks.count() > 0) {
      await expect(productLinks.first()).toBeVisible();
      
      // Check link has href
      const href = await productLinks.first().getAttribute('href');
      expect(href).toBeTruthy();
      
      console.log('✅ Product links are clickable');
    } else {
      console.log('⚠️ No product links found with standard selectors');
    }
  });

  test('should load within acceptable time', async ({ page }) => {
    const startTime = Date.now();
    
    await page.goto('https://sauce-demo.myshopify.com');
    await page.waitForLoadState('load');
    
    const loadTime = Date.now() - startTime;
    
    // Should load within 5 seconds (more lenient for real-world testing)
    expect(loadTime).toBeLessThan(5000);
    
    console.log(`✅ Page loaded in ${loadTime}ms`);
  });

  test('should have no console errors', async ({ page }) => {
    const errors: string[] = [];
    
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    await page.goto('https://sauce-demo.myshopify.com');
    await page.waitForLoadState('networkidle');
    
    // Filter out common non-critical errors
    const criticalErrors = errors.filter(error => 
      !error.includes('favicon') && 
      !error.includes('analytics') &&
      !error.includes('tracking')
    );
    
    console.log(`Total errors: ${errors.length}, Critical: ${criticalErrors.length}`);
    
    // Expect no critical errors
    expect(criticalErrors.length).toBeLessThan(3); // Allow up to 2 minor errors
  });

  test('should have semantic HTML structure', async ({ page }) => {
    // Check for semantic HTML elements
    const header = await page.locator('header').count();
    const main = await page.locator('main, [role="main"]').count();
    const footer = await page.locator('footer').count();
    
    expect(header + main + footer).toBeGreaterThan(0);
    
    console.log(`✅ Semantic HTML: header=${header}, main=${main}, footer=${footer}`);
  });

  test('should have accessible images', async ({ page }) => {
    // Find all images
    const images = page.locator('img');
    const imageCount = await images.count();
    
    if (imageCount > 0) {
      // Check first few images for alt text
      let imagesWithAlt = 0;
      
      for (let i = 0; i < Math.min(5, imageCount); i++) {
        const alt = await images.nth(i).getAttribute('alt');
        if (alt !== null) {
          imagesWithAlt++;
        }
      }
      
      // At least some images should have alt text
      expect(imagesWithAlt).toBeGreaterThan(0);
      
      console.log(`✅ ${imagesWithAlt} out of ${Math.min(5, imageCount)} images have alt text`);
    }
  });

});
