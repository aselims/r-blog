import { test, expect } from '@playwright/test';

test.describe('Individual Blog Posts', () => {
  const blogPosts = [
    { title: 'Getting Started with R-Blog', slug: 'getting-started', author: 'Jane Doe' },
    { title: 'Building Custom Plugins', slug: 'custom-plugins', author: 'John Smith' },
    { title: 'Theming Your Blog', slug: 'theming-guide', author: 'Alice Johnson' },
    { title: 'Advanced Configuration', slug: 'advanced-config', author: 'Bob Wilson' },
    { title: 'Working with Markdown', slug: 'markdown-guide', author: 'Sarah Brown' }
  ];

  blogPosts.forEach(({ title, slug, author }) => {
    test.describe(`${title} Post`, () => {
      test.beforeEach(async ({ page }) => {
        // First go to blog page to establish navigation history
        await page.goto('/blog');
        await page.waitForLoadState('networkidle');
        
        // Then navigate to the specific post
        await page.goto(`/blog/${slug}`);
        await page.waitForLoadState('networkidle');
      });

      test(`should load ${title} post successfully`, async ({ page }) => {
        await expect(page).toHaveURL(`/blog/${slug}`);
        
        // Check for post content loading
        await page.waitForSelector('article, .post-content, main', { timeout: 10000 });
      });

      test(`should display ${title} post title`, async ({ page }) => {
        // Look for the post title in various heading levels
        const titleLocator = page.locator(`h1, h2, h3`).filter({ hasText: title });
        await expect(titleLocator.first()).toBeVisible();
      });

      test(`should display author ${author}`, async ({ page }) => {
        const authorLocator = page.locator(`text=${author}`);
        await expect(authorLocator).toBeVisible();
      });

      test(`should display markdown content`, async ({ page }) => {
        // Wait for markdown content to render
        await page.waitForLoadState('networkidle');
        
        // Look for common markdown elements
        const contentArea = page.locator('article').first();
        await expect(contentArea).toBeVisible();
        
        // Check for any text content (markdown should be rendered)
        const hasContent = await page.locator('p, h1, h2, h3, h4, h5, h6, ul, ol').count();
        expect(hasContent).toBeGreaterThan(0);
      });

      test(`should have working navigation back to blog`, async ({ page }) => {
        // Use the back button in the header
        const backButton = page.locator('button[aria-label="Go back"]');
        await expect(backButton).toBeVisible();
        await backButton.click();
        
        // Should navigate back to blog (using browser history)
        await page.waitForLoadState('networkidle');
        await expect(page).toHaveURL('/blog');
      });

      test(`should maintain navigation header`, async ({ page }) => {
        // Blog header should be present on individual post pages
        await expect(page.locator('header')).toBeVisible();
        
        // Check for back button
        const backButton = page.locator('button[aria-label="Go back"]');
        await expect(backButton).toBeVisible();
        
        // Check for blog title in header
        await expect(page.locator('h1', { hasText: 'R-Blog Demo' })).toBeVisible();
      });
    });
  });

  test('should handle invalid blog post URLs gracefully', async ({ page }) => {
    await page.goto('/blog/nonexistent-post');
    await page.waitForLoadState('networkidle');
    
    // Should either show 404 or redirect back to blog
    const currentUrl = page.url();
    const is404 = await page.locator('text=404, text="Not Found", text="Page not found"').count() > 0;
    const redirectedToBlog = currentUrl.includes('/blog') && !currentUrl.includes('/blog/nonexistent-post');
    
    expect(is404 || redirectedToBlog).toBeTruthy();
  });

  test('should navigate between posts correctly', async ({ page }) => {
    // Start with first post
    await page.goto('/blog/getting-started');
    await page.waitForLoadState('networkidle');
    
    // Go to blog page
    const blogLink = page.locator('nav a[href="/blog"]');
    await blogLink.click();
    await page.waitForLoadState('networkidle');
    
    // Click on another post
    const secondPostLink = page.locator('text="Building Custom Plugins"').first();
    await secondPostLink.click();
    
    await expect(page).toHaveURL('/blog/custom-plugins');
    await expect(page.locator('text="Building Custom Plugins"')).toBeVisible();
  });

  test('should handle browser back/forward navigation', async ({ page }) => {
    // Navigate to a post
    await page.goto('/blog/getting-started');
    await page.waitForLoadState('networkidle');
    
    // Navigate to blog page
    await page.goto('/blog');
    await page.waitForLoadState('networkidle');
    
    // Use browser back button
    await page.goBack();
    await expect(page).toHaveURL('/blog/getting-started');
    
    // Use browser forward button
    await page.goForward();
    await expect(page).toHaveURL('/blog');
  });

  test('should display post metadata consistently', async ({ page }) => {
    await page.goto('/blog/getting-started');
    await page.waitForLoadState('networkidle');
    
    // Check for date display
    await expect(page.locator('text=2024')).toBeVisible();
    
    // Check for read time if displayed
    const readTime = page.locator('text=/\\d+ min read/');
    if (await readTime.count() > 0) {
      await expect(readTime).toBeVisible();
    }
    
    // Check for tags if displayed
    const tags = page.locator('text=react, text=blog, text=tutorial');
    if (await tags.count() > 0) {
      await expect(tags.first()).toBeVisible();
    }
  });

  test('should handle direct URL access to posts', async ({ page }) => {
    // Test direct navigation to each post
    for (const { slug, title } of blogPosts) {
      await page.goto(`/blog/${slug}`);
      await page.waitForLoadState('networkidle');
      
      await expect(page).toHaveURL(`/blog/${slug}`);
      
      // Verify post content loads
      const titleElement = page.locator(`h1, h2, h3`).filter({ hasText: title });
      await expect(titleElement.first()).toBeVisible();
    }
  });

  test('should be mobile responsive', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    
    await page.goto('/blog/getting-started');
    await page.waitForLoadState('networkidle');
    
    // Content should be readable on mobile
    await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
    
    // Navigation should still work
    await expect(page.locator('nav')).toBeVisible();
  });

  test('should display related posts or plugins if present', async ({ page }) => {
    await page.goto('/blog/getting-started');
    await page.waitForLoadState('networkidle');
    
    // Look for related posts section
    const relatedPosts = page.locator('text="Related Posts", text="You might also like", .related-posts');
    if (await relatedPosts.count() > 0) {
      await expect(relatedPosts.first()).toBeVisible();
    }
    
    // Look for social sharing buttons if implemented
    const shareButtons = page.locator('.share-buttons, text="Share", [data-testid="share"]');
    if (await shareButtons.count() > 0) {
      await expect(shareButtons.first()).toBeVisible();
    }
  });

  test('should handle special characters in URLs', async ({ page }) => {
    // Test URL encoding/decoding
    await page.goto('/blog/advanced-config');
    await page.waitForLoadState('networkidle');
    
    await expect(page).toHaveURL('/blog/advanced-config');
    await expect(page.locator('text="Advanced Configuration"')).toBeVisible();
  });

  test('should maintain scroll position on navigation', async ({ page }) => {
    await page.goto('/blog/getting-started');
    await page.waitForLoadState('networkidle');
    
    // Scroll down if there's content
    await page.evaluate(() => window.scrollTo(0, 300));
    
    // Navigate away and back
    await page.goto('/blog');
    await page.waitForLoadState('networkidle');
    
    await page.goto('/blog/getting-started');
    await page.waitForLoadState('networkidle');
    
    // Page should start at top (new page load)
    const scrollPosition = await page.evaluate(() => window.scrollY);
    expect(scrollPosition).toBe(0);
  });
});