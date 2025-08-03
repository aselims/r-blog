import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load homepage successfully', async ({ page }) => {
    await expect(page).toHaveTitle(/R-Blog Demo/);
    await expect(page).toHaveURL('/');
  });

  test('should display correct header and navigation', async ({ page }) => {
    // Check main header title
    await expect(page.locator('h1').filter({ hasText: 'R-Blog Demo' })).toBeVisible();
    
    // Check navigation links
    const homeLink = page.locator('nav a[href="/"]');
    const blogLink = page.locator('nav a[href="/blog"]');
    
    await expect(homeLink).toBeVisible();
    await expect(homeLink).toHaveText('Home');
    
    await expect(blogLink).toBeVisible();
    await expect(blogLink).toHaveText('Blog');
  });

  test('should display welcome section correctly', async ({ page }) => {
    // Check main welcome heading
    const welcomeHeading = page.locator('h2').filter({ hasText: 'Welcome to R-Blog Demo' });
    await expect(welcomeHeading).toBeVisible();
    
    // Check description text
    const description = page.locator('text=A pluggable, customizable React blog module');
    await expect(description).toBeVisible();
    
    // Check "View Blog Posts" button
    const viewBlogButton = page.locator('a').filter({ hasText: 'View Blog Posts' });
    await expect(viewBlogButton).toBeVisible();
    await expect(viewBlogButton).toHaveAttribute('href', '/blog');
  });

  test('should display feature cards', async ({ page }) => {
    // Test all three feature cards are present
    const featureCards = page.locator('.grid .text-center');
    await expect(featureCards).toHaveCount(3);
    
    // Check Markdown Support feature
    const markdownFeature = page.locator('text=Markdown Support').locator('..');
    await expect(markdownFeature).toBeVisible();
    await expect(markdownFeature.locator('text=Write your blog posts in markdown')).toBeVisible();
    
    // Check Search & Filter feature  
    const searchFeature = page.locator('text=Search & Filter').locator('..');
    await expect(searchFeature).toBeVisible();
    await expect(searchFeature.locator('text=Built-in search functionality')).toBeVisible();
    
    // Check Plugin System feature
    const pluginFeature = page.locator('text=Plugin System').locator('..');
    await expect(pluginFeature).toBeVisible();
    await expect(pluginFeature.locator('text=Extend functionality with a powerful plugin system')).toBeVisible();
  });

  test('should navigate to blog when clicking "View Blog Posts"', async ({ page }) => {
    const viewBlogButton = page.locator('a').filter({ hasText: 'View Blog Posts' });
    await viewBlogButton.click();
    
    await expect(page).toHaveURL('/blog');
    await page.waitForLoadState('networkidle');
  });

  test('should navigate to blog via header navigation', async ({ page }) => {
    const blogLink = page.locator('nav a[href="/blog"]');
    await blogLink.click();
    
    await expect(page).toHaveURL('/blog');
    await page.waitForLoadState('networkidle');
  });

  test('should highlight home link as active', async ({ page }) => {
    const homeLink = page.locator('nav a[href="/"]');
    
    // Check if home link has active styling (text-gray-500 suggests it's the current page)
    await expect(homeLink).toHaveClass(/text-gray-500/);
  });

  test('should have proper responsive layout', async ({ page }) => {
    // Test desktop layout
    await page.setViewportSize({ width: 1200, height: 800 });
    await expect(page.locator('.grid')).toBeVisible();
    
    // Test mobile layout
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page.locator('h2').filter({ hasText: 'Welcome to R-Blog Demo' })).toBeVisible();
    
    // Check if navigation exists (may be hidden on mobile with hidden class)
    await expect(page.locator('nav')).toBeAttached();
  });

  test('should have proper semantic structure', async ({ page }) => {
    // Check for proper heading hierarchy
    const h1 = page.locator('h1');
    const h2 = page.locator('h2').first();
    const h3 = page.locator('h3').first();
    
    await expect(h1).toBeVisible();
    await expect(h2).toBeVisible(); 
    await expect(h3).toBeVisible();
    
    // Check main content structure
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('header')).toBeVisible();
  });

  test('should handle navigation hover states', async ({ page }) => {
    const blogLink = page.locator('nav a[href="/blog"]');
    
    // Hover over blog link (hover styles are CSS-based, just verify hover action works)
    await blogLink.hover();
    await expect(blogLink).toBeVisible();
  });
});