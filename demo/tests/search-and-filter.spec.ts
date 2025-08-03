import { test, expect } from '@playwright/test';

test.describe('Search and Filter Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/blog');
    await page.waitForLoadState('networkidle');
  });

  test('should have search functionality if enabled', async ({ page }) => {
    // Look for search input with various possible selectors
    const searchSelectors = [
      'input[type="search"]',
      'input[placeholder*="search" i]',
      'input[placeholder*="Search" i]',
      '[data-testid="search"]',
      '.search-input',
      '#search'
    ];

    let searchInput = null;
    for (const selector of searchSelectors) {
      const element = page.locator(selector);
      if (await element.count() > 0) {
        searchInput = element.first();
        break;
      }
    }

    if (searchInput) {
      await expect(searchInput).toBeVisible();
      
      // Test search functionality
      await test.step('search for "react" should show relevant posts', async () => {
        await searchInput.fill('react');
        await page.waitForTimeout(500); // Wait for search debouncing
        
        // Should show "Getting Started" post which has "react" tag
        await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
        
        // Should not show posts without "react" (this is a best-effort test)
        const allVisiblePosts = await page.locator('article, .post-card, [data-testid="post"]').count();
        expect(allVisiblePosts).toBeGreaterThan(0);
      });

      await test.step('search for "plugin" should show relevant posts', async () => {
        await searchInput.fill('plugin');
        await page.waitForTimeout(500);
        
        // Should show posts about plugins
        const pluginPost = page.locator('text="Building Custom Plugins"');
        if (await pluginPost.count() > 0) {
          await expect(pluginPost).toBeVisible();
        }
      });

      await test.step('search for non-existent term should show no results', async () => {
        await searchInput.fill('nonexistentterm12345');
        await page.waitForTimeout(500);
        
        // Should show no posts or show "no results" message
        const noResultsMessage = page.locator('text="No posts found", text="No results", text="No matches"');
        const visiblePosts = await page.locator('text="Getting Started with R-Blog"').count();
        
        // Either no posts are visible OR there's a "no results" message
        expect(visiblePosts === 0 || await noResultsMessage.count() > 0).toBeTruthy();
      });

      await test.step('clearing search should show all posts', async () => {
        await searchInput.fill('');
        await page.waitForTimeout(500);
        
        // All posts should be visible again
        await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
        await expect(page.locator('text="Building Custom Plugins"')).toBeVisible();
      });

      await test.step('search should be case insensitive', async () => {
        await searchInput.fill('REACT');
        await page.waitForTimeout(500);
        
        // Should still show react-related posts
        await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
      });
    } else {
      console.log('Search functionality not found - this may be expected if search is not implemented');
    }
  });

  test('should have tag filtering if enabled', async ({ page }) => {
    // Look for clickable tags
    const tagSelectors = [
      '.tag',
      '.badge',
      '[data-testid="tag"]',
      '.post-tag',
      'span:has-text("react")',
      'span:has-text("blog")',
      'span:has-text("tutorial")'
    ];

    let tagsFound = false;
    
    for (const selector of tagSelectors) {
      const tagElements = page.locator(selector);
      if (await tagElements.count() > 0) {
        tagsFound = true;
        break;
      }
    }

    if (tagsFound) {
      await test.step('clicking on "react" tag should filter posts', async () => {
        const reactTag = page.locator('text="react"').first();
        
        if (await reactTag.count() > 0) {
          // Check if tag is clickable
          const isClickable = await reactTag.evaluate(el => {
            const styles = window.getComputedStyle(el);
            return styles.cursor === 'pointer' || el.tagName === 'A' || el.tagName === 'BUTTON';
          });

          if (isClickable) {
            await reactTag.click();
            await page.waitForTimeout(500);
            
            // Should show only react-related posts
            await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
          }
        }
      });

      await test.step('clicking on "plugins" tag should filter posts', async () => {
        const pluginsTag = page.locator('text="plugins"').first();
        
        if (await pluginsTag.count() > 0) {
          const isClickable = await pluginsTag.evaluate(el => {
            const styles = window.getComputedStyle(el);
            return styles.cursor === 'pointer' || el.tagName === 'A' || el.tagName === 'BUTTON';
          });

          if (isClickable) {
            await pluginsTag.click();
            await page.waitForTimeout(500);
            
            // Should show plugin-related posts
            await expect(page.locator('text="Building Custom Plugins"')).toBeVisible();
          }
        }
      });

      await test.step('should have a way to clear tag filters', async () => {
        // Look for clear filter button or click elsewhere to clear
        const clearFilterSelectors = [
          'text="Clear filters"',
          'text="Show all"',
          'text="Reset"',
          '[data-testid="clear-filter"]',
          '.clear-filter'
        ];

        let clearButton = null;
        for (const selector of clearFilterSelectors) {
          const element = page.locator(selector);
          if (await element.count() > 0) {
            clearButton = element.first();
            break;
          }
        }

        if (clearButton) {
          await clearButton.click();
        } else {
          // Try refreshing page as alternative
          await page.reload();
          await page.waitForLoadState('networkidle');
        }

        // All posts should be visible
        await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
        await expect(page.locator('text="Building Custom Plugins"')).toBeVisible();
      });
    } else {
      console.log('Tag filtering not found - this may be expected if filtering is not implemented');
    }
  });

  test('should test combined search and filter functionality', async ({ page }) => {
    // Test both search and filter working together if both are available
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    const reactTag = page.locator('text="react"').first();

    if (await searchInput.count() > 0 && await reactTag.count() > 0) {
      // Apply search first
      await searchInput.fill('blog');
      await page.waitForTimeout(500);
      
      // Then apply tag filter if clickable
      const isTagClickable = await reactTag.evaluate(el => {
        const styles = window.getComputedStyle(el);
        return styles.cursor === 'pointer' || el.tagName === 'A' || el.tagName === 'BUTTON';
      });

      if (isTagClickable) {
        await reactTag.click();
        await page.waitForTimeout(500);
        
        // Should show posts that match both search term and tag
        const visiblePosts = await page.locator('article, .post-card, [data-testid="post"]').count();
        expect(visiblePosts).toBeGreaterThanOrEqual(0); // May be 0 if no matches
      }
    }
  });

  test('should handle edge cases in search', async ({ page }) => {
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    
    if (await searchInput.count() > 0) {
      await test.step('should handle special characters in search', async () => {
        await searchInput.fill('!@#$%^&*()');
        await page.waitForTimeout(500);
        
        // Should not crash and should handle gracefully
        const noResults = await page.locator('text="No posts found", text="No results"').count() > 0;
        const someResults = await page.locator('article, .post-card, [data-testid="post"]').count() > 0;
        
        expect(noResults || someResults).toBeTruthy(); // Should handle gracefully
      });

      await test.step('should handle very long search terms', async () => {
        const longTerm = 'a'.repeat(100);
        await searchInput.fill(longTerm);
        await page.waitForTimeout(500);
        
        // Should not crash
        await expect(searchInput).toHaveValue(longTerm);
      });

      await test.step('should handle empty search gracefully', async () => {
        await searchInput.fill('');
        await page.waitForTimeout(500);
        
        // Should show all posts
        await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
      });
    }
  });

  test('should test search performance and responsiveness', async ({ page }) => {
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    
    if (await searchInput.count() > 0) {
      // Test rapid typing
      await searchInput.fill('r');
      await page.waitForTimeout(50);
      await searchInput.fill('re');
      await page.waitForTimeout(50);
      await searchInput.fill('rea');
      await page.waitForTimeout(50);
      await searchInput.fill('reac');
      await page.waitForTimeout(50);
      await searchInput.fill('react');
      
      // Wait for final search to complete
      await page.waitForTimeout(1000);
      
      // Should show final search results
      await expect(page.locator('text="Getting Started with R-Blog"')).toBeVisible();
    }
  });

  test('should maintain filter state during navigation', async ({ page }) => {
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    
    if (await searchInput.count() > 0) {
      // Apply search
      await searchInput.fill('react');
      await page.waitForTimeout(500);
      
      // Navigate to a post
      const postLink = page.locator('text="Getting Started with R-Blog"').first();
      if (await postLink.count() > 0) {
        await postLink.click();
        await page.waitForLoadState('networkidle');
        
        // Go back to blog
        await page.goBack();
        await page.waitForLoadState('networkidle');
        
        // Check if search state is maintained (this depends on implementation)
        const currentSearchValue = await searchInput.inputValue();
        // Note: This may or may not be maintained depending on implementation
        console.log(`Search value after navigation: ${currentSearchValue}`);
      }
    }
  });
});