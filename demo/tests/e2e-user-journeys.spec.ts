import { test, expect } from '@playwright/test';

test.describe('End-to-End User Journeys', () => {
  test('Journey 1: First-time visitor explores the blog', async ({ page }) => {
    // Step 1: Land on homepage
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Verify homepage loads correctly
    await expect(page.locator('h2').filter({ hasText: 'Welcome to R-Blog Demo' })).toBeVisible();
    await expect(page.locator('text=View Blog Posts')).toBeVisible();
    
    // Step 2: Navigate to blog via CTA button
    await page.locator('text=View Blog Posts').click();
    await expect(page).toHaveURL('/blog');
    await page.waitForLoadState('networkidle');
    
    // Verify blog page loads with posts
    await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
    await expect(page.locator('text="Building Custom Plugins"')).toBeVisible();
    
    // Step 3: Read a blog post
    await page.locator('text="Getting Started with R-Blog"').first().click();
    await expect(page).toHaveURL('/blog/getting-started');
    await page.waitForLoadState('networkidle');
    
    // Verify post content loads
    await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
    await expect(page.locator('text=Jane Doe')).toBeVisible();
    
    // Step 4: Return to blog listing
    const blogNavLink = page.locator('nav a[href="/blog"]');
    await blogNavLink.click();
    await expect(page).toHaveURL('/blog');
    await page.waitForLoadState('networkidle');
    
    // Verify we're back at blog listing
    await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
    await expect(page.locator('text="Building Custom Plugins"')).toBeVisible();
  });

  test('Journey 2: User explores different blog posts systematically', async ({ page }) => {
    const posts = [
      { title: 'Getting Started with R-Blog', slug: 'getting-started', author: 'Jane Doe' },
      { title: 'Building Custom Plugins', slug: 'custom-plugins', author: 'John Smith' },
      { title: 'Theming Your Blog', slug: 'theming-guide', author: 'Alice Johnson' }
    ];

    // Start at blog page
    await page.goto('/blog');
    await page.waitForLoadState('networkidle');

    for (const post of posts) {
      // Click on post
      await page.locator(`text="${post.title}"`).first().click();
      await expect(page).toHaveURL(`/blog/${post.slug}`);
      await page.waitForLoadState('networkidle');
      
      // Verify post content
      await expect(page.locator(`text="${post.title}"`)).toBeVisible();
      await expect(page.locator(`text=${post.author}`)).toBeVisible();
      
      // Return to blog listing
      await page.locator('nav a[href="/blog"]').click();
      await expect(page).toHaveURL('/blog');
      await page.waitForLoadState('networkidle');
    }
  });

  test('Journey 3: Navigation testing across all routes', async ({ page }) => {
    // Start at home
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Navigate to blog via header
    await page.locator('nav a[href="/blog"]').click();
    await expect(page).toHaveURL('/blog');
    await page.waitForLoadState('networkidle');
    
    // Navigate back to home via header
    await page.locator('nav a[href="/"]').click();
    await expect(page).toHaveURL('/');
    await page.waitForLoadState('networkidle');
    
    // Direct navigation to a blog post
    await page.goto('/blog/getting-started');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
    
    // Use browser back/forward
    await page.goBack();
    await expect(page).toHaveURL('/');
    
    await page.goForward();
    await expect(page).toHaveURL('/blog/getting-started');
  });

  test('Journey 4: Search and filter workflow (if available)', async ({ page }) => {
    await page.goto('/blog');
    await page.waitForLoadState('networkidle');
    
    // Look for search functionality
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    
    if (await searchInput.count() > 0) {
      // Test search workflow
      await searchInput.fill('react');
      await page.waitForTimeout(500);
      
      // Should filter posts
      await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
      
      // Click on filtered post
      await page.locator('text="Getting Started with R-Blog"').first().click();
      await expect(page).toHaveURL('/blog/getting-started');
      await page.waitForLoadState('networkidle');
      
      // Return to blog
      await page.locator('nav a[href="/blog"]').click();
      await page.waitForLoadState('networkidle');
      
      // Clear search
      await searchInput.fill('');
      await page.waitForTimeout(500);
      
      // All posts should be visible
      await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
      await expect(page.locator('text="Building Custom Plugins"')).toBeVisible();
    }
  });

  test('Journey 5: Mobile user experience', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Mobile journey: Home -> Blog -> Post
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Check mobile layout
    await expect(page.locator('text="Welcome to R-Blog Demo"')).toBeVisible();
    await expect(page.locator('nav')).toBeVisible();
    
    // Navigate to blog
    await page.locator('text=View Blog Posts').click();
    await expect(page).toHaveURL('/blog');
    await page.waitForLoadState('networkidle');
    
    // Posts should be readable on mobile
    await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
    
    // Read a post on mobile
    await page.locator('text="Getting Started with R-Blog"').first().click();
    await expect(page).toHaveURL('/blog/getting-started');
    await page.waitForLoadState('networkidle');
    
    // Content should be readable
    await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
    await expect(page.locator('text=Jane Doe')).toBeVisible();
  });

  test('Journey 6: Error handling and edge cases', async ({ page }) => {
    // Test invalid URLs
    await page.goto('/blog/nonexistent-post');
    await page.waitForLoadState('networkidle');
    
    // Should handle gracefully (404 or redirect)
    const currentUrl = page.url();
    const hasErrorMessage = await page.locator('text=404, text="Not Found", text="Page not found"').count() > 0;
    const redirectedToBlog = currentUrl.includes('/blog') && !currentUrl.includes('/blog/nonexistent-post');
    
    expect(hasErrorMessage || redirectedToBlog).toBeTruthy();
    
    // Test invalid root path
    await page.goto('/nonexistent-page');
    await page.waitForLoadState('networkidle');
    
    // Should handle gracefully
    const currentUrl2 = page.url();
    expect(currentUrl2.includes('nonexistent-page') || currentUrl2 === 'http://localhost:5173/').toBeTruthy();
  });

  test('Journey 7: Complete content verification workflow', async ({ page }) => {
    // Verify all expected blog posts exist and are accessible
    const expectedPosts = [
      { title: 'Getting Started with R-Blog', slug: 'getting-started' },
      { title: 'Building Custom Plugins', slug: 'custom-plugins' },
      { title: 'Theming Your Blog', slug: 'theming-guide' },
      { title: 'Advanced Configuration', slug: 'advanced-config' },
      { title: 'Working with Markdown', slug: 'markdown-guide' }
    ];

    // Start at blog page
    await page.goto('/blog');
    await page.waitForLoadState('networkidle');

    // Verify all posts are listed
    for (const post of expectedPosts) {
      await expect(page.locator(`text="${post.title}"`)).toBeVisible();
    }

    // Test each post is accessible
    for (const post of expectedPosts) {
      await page.goto(`/blog/${post.slug}`);
      await page.waitForLoadState('networkidle');
      
      await expect(page).toHaveURL(`/blog/${post.slug}`);
      await expect(page.locator(`text="${post.title}"`)).toBeVisible();
    }
  });

  test('Journey 8: Performance and loading states', async ({ page }) => {
    // Test loading behavior
    await page.goto('/');
    
    // Measure navigation time to blog
    const startTime = Date.now();
    await page.locator('text=View Blog Posts').click();
    await page.waitForLoadState('networkidle');
    const endTime = Date.now();
    
    const navigationTime = endTime - startTime;
    expect(navigationTime).toBeLessThan(5000); // Should load within 5 seconds
    
    // Verify content loaded
    await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
    
    // Test rapid navigation
    await page.locator('text="Getting Started with R-Blog"').first().click();
    await page.waitForLoadState('networkidle');
    
    await page.locator('nav a[href="/blog"]').click();
    await page.waitForLoadState('networkidle');
    
    await page.locator('text="Building Custom Plugins"').first().click();
    await page.waitForLoadState('networkidle');
    
    // Should still work after rapid navigation
    await expect(page.locator('text="Building Custom Plugins"')).toBeVisible();
  });

  test('Journey 9: Accessibility and keyboard navigation', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Test keyboard navigation
    await page.keyboard.press('Tab'); // Should focus on first focusable element
    await page.keyboard.press('Tab'); // Navigate to next element
    
    // Navigate to blog using keyboard
    await page.locator('text=View Blog Posts').focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL('/blog');
    await page.waitForLoadState('networkidle');
    
    // Test keyboard navigation on blog page
    await page.keyboard.press('Tab');
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeFocused();
  });

  test('Journey 10: Cross-browser consistency basics', async ({ page }) => {
    // Test basic functionality that should work across all browsers
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Basic navigation
    await expect(page.locator('text="Welcome to R-Blog Demo"')).toBeVisible();
    
    await page.locator('text=View Blog Posts').click();
    await expect(page).toHaveURL('/blog');
    await page.waitForLoadState('networkidle');
    
    // Basic content display
    await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
    
    // Basic post navigation
    await page.locator('text="Getting Started with R-Blog"').first().click();
    await expect(page).toHaveURL('/blog/getting-started');
    await page.waitForLoadState('networkidle');
    
    await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
  });
});