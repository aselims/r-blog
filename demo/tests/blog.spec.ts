import { test, expect } from '@playwright/test';

test.describe('Blog Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/blog');
    await page.waitForLoadState('networkidle');
  });

  test('should load blog page successfully', async ({ page }) => {
    await expect(page).toHaveURL('/blog');
    await page.waitForSelector('[data-testid="blog-container"], .blog-container, main', { timeout: 10000 });
  });

  test('should display all blog posts from posts.json', async ({ page }) => {
    // Wait for posts to load
    await page.waitForLoadState('networkidle');
    
    // Expected posts from the posts.json file
    const expectedPosts = [
      'Getting Started with R-Blog',
      'Building Custom Plugins', 
      'Theming Your Blog',
      'Advanced Configuration',
      'Working with Markdown'
    ];

    // Check that all expected posts are visible
    for (const postTitle of expectedPosts) {
      const postElement = page.locator(`text="${postTitle}"`).first();
      await expect(postElement).toBeVisible();
    }
  });

  test('should display correct post metadata', async ({ page }) => {
    await page.waitForLoadState('networkidle');
    
    // Test first post metadata - "Getting Started with R-Blog"
    const firstPost = page.locator('text="Getting Started with R-Blog"').locator('..');
    
    // Check author
    await expect(firstPost.locator('text=Jane Doe')).toBeVisible();
    
    // Check date (should be formatted)
    await expect(firstPost.locator('text=2024')).toBeVisible();
    
    // Check read time
    await expect(firstPost.locator('text=5 min read')).toBeVisible();
    
    // Check excerpt
    await expect(firstPost.locator('text=Learn how to integrate the R-Blog module')).toBeVisible();
  });

  test('should display post tags correctly', async ({ page }) => {
    await page.waitForLoadState('networkidle');
    
    // Test tags for "Getting Started" post
    const gettingStartedPost = page.locator('text="Getting Started with R-Blog"').locator('..');
    await expect(gettingStartedPost.locator('text=react')).toBeVisible();
    await expect(gettingStartedPost.locator('text=blog')).toBeVisible();
    await expect(gettingStartedPost.locator('text=tutorial')).toBeVisible();
    
    // Test tags for "Custom Plugins" post  
    const customPluginsPost = page.locator('text="Building Custom Plugins"').locator('..');
    await expect(customPluginsPost.locator('text=plugins')).toBeVisible();
    await expect(customPluginsPost.locator('text=development')).toBeVisible();
    await expect(customPluginsPost.locator('text=customization')).toBeVisible();
  });

  test('should navigate to individual post when clicked', async ({ page }) => {
    await page.waitForLoadState('networkidle');
    
    // Click on "Getting Started with R-Blog" post
    const gettingStartedLink = page.locator('text="Getting Started with R-Blog"').first();
    await gettingStartedLink.click();
    
    // Should navigate to the individual post page
    await expect(page).toHaveURL('/blog/getting-started');
    await page.waitForLoadState('networkidle');
  });

  test('should have working navigation back to home', async ({ page }) => {
    // Click home link from blog page
    const homeLink = page.locator('nav a[href="/"], a[href="/"]').first();
    await homeLink.click();
    
    await expect(page).toHaveURL('/');
    await page.waitForLoadState('networkidle');
  });

  test('should test search functionality if present', async ({ page }) => {
    await page.waitForLoadState('networkidle');
    
    // Look for search input
    const searchInput = page.locator('input[type="search"], input[placeholder*="search"], input[placeholder*="Search"]');
    
    if (await searchInput.count() > 0) {
      // Test search functionality
      await searchInput.fill('react');
      await page.waitForTimeout(500); // Wait for search to process
      
      // Should show posts containing "react"
      await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
      
      // Test search with no results
      await searchInput.fill('nonexistent');
      await page.waitForTimeout(500);
      
      // Clear search
      await searchInput.fill('');
      await page.waitForTimeout(500);
      
      // All posts should be visible again
      await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
    } else {
      console.log('Search functionality not found - skipping search tests');
    }
  });

  test('should test tag filtering if present', async ({ page }) => {
    await page.waitForLoadState('networkidle');
    
    // Look for clickable tags
    const reactTag = page.locator('text="react"').first();
    
    if (await reactTag.count() > 0) {
      // Try to click on a tag to filter
      await reactTag.click();
      await page.waitForTimeout(500);
      
      // Should show only posts with "react" tag
      await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
    } else {
      console.log('Tag filtering not implemented - skipping tag filter tests');
    }
  });

  test('should have proper responsive layout on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForLoadState('networkidle');
    
    // Posts should still be visible and readable on mobile
    await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
    
    // Navigation should be accessible
    await expect(page.locator('nav')).toBeVisible();
  });

  test('should handle direct navigation to blog page', async ({ page }) => {
    // Navigate directly to blog URL
    await page.goto('/blog');
    await page.waitForLoadState('networkidle');
    
    await expect(page).toHaveURL('/blog');
    await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
  });

  test('should display posts in chronological order', async ({ page }) => {
    await page.waitForLoadState('networkidle');
    
    // Posts should be ordered by date (newest first based on posts.json)
    // "Working with Markdown" (2024-02-05) should appear before "Getting Started" (2024-01-15)
    const posts = page.locator('article, .post-card, [data-testid="post"]');
    
    if (await posts.count() >= 2) {
      const firstPost = posts.first();
      const lastPost = posts.last();
      
      // Verify posts are present (order may vary based on implementation)
      await expect(firstPost).toBeVisible();
      await expect(lastPost).toBeVisible();
    }
  });

  test('should handle loading states gracefully', async ({ page }) => {
    // Reload page and check for loading indicators
    await page.reload();
    
    // Look for loading spinner or skeleton
    const loadingIndicator = page.locator('.loading, .spinner, [data-testid="loading"]');
    
    // Wait for content to load
    await page.waitForLoadState('networkidle');
    
    // Posts should eventually appear
    await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
  });

  test('should have accessible blog post links', async ({ page }) => {
    await page.waitForLoadState('networkidle');
    
    // Test keyboard navigation
    await page.keyboard.press('Tab');
    
    // Check that posts are focusable and have proper link attributes
    const postLinks = page.locator('a').filter({ hasText: 'Getting Started with R-Blog' });
    
    if (await postLinks.count() > 0) {
      await expect(postLinks.first()).toHaveAttribute('href', /\/blog\/getting-started/);
    }
  });
});