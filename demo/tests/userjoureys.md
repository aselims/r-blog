# User Journey Testing Map for R-Blog Demo

## Overview
This document outlines the complete user journeys for the R-Blog demo application that need to be tested to ensure a seamless user experience.

## Base URL
- Development: http://localhost:5173

## User Journeys

### Journey 1: First-time Visitor Experience
**Goal**: New visitor lands on homepage and explores the blog
**Path**: Home → Blog → Individual Post → Back to Blog

**Steps**:
1. **Landing on Homepage** (`/`)
   - Verify page loads successfully
   - Check "Welcome to R-Blog Demo" heading is visible
   - Verify navigation menu is present (Home, Blog)
   - Check feature cards are displayed (Markdown Support, Search & Filter, Plugin System)
   - Verify "View Blog Posts" button is present and functional

2. **Navigation to Blog** (`/blog`)
   - Click "View Blog Posts" button from homepage
   - Verify redirect to `/blog` route
   - Check blog page loads with post listings
   - Verify all blog posts from posts.json are displayed
   - Check post metadata (title, author, date, excerpt, tags, read time)

3. **Individual Post Navigation** (`/blog/:slug`)
   - Click on a blog post from the listing
   - Verify navigation to individual post page
   - Check post content loads correctly
   - Verify markdown rendering works
   - Check navigation back to blog works

### Journey 2: Blog Content Exploration
**Goal**: User explores different blog posts and uses filtering/search features
**Path**: Blog → Search/Filter → Individual Posts → Navigation

**Steps**:
1. **Blog Post Listing Verification**
   - Verify all 5 posts from posts.json are displayed:
     - "Getting Started with R-Blog" (getting-started)
     - "Building Custom Plugins" (custom-plugins) 
     - "Theming Your Blog" (theming-guide)
     - "Advanced Configuration" (advanced-config)
     - "Working with Markdown" (markdown-guide)

2. **Search Functionality** (if enabled)
   - Locate search input field
   - Test search with various keywords
   - Verify search results update dynamically
   - Test edge cases (no results, special characters)

3. **Tag Filtering** (if enabled)
   - Verify tag display on post cards
   - Test clicking on tags to filter posts
   - Check filter combinations
   - Verify filter reset functionality

### Journey 3: Navigation and Routing
**Goal**: Ensure all navigation patterns work correctly
**Path**: Comprehensive navigation testing

**Steps**:
1. **Header Navigation**
   - Test Home link from all pages
   - Test Blog link from all pages
   - Verify active states and hover effects

2. **URL Direct Access**
   - Test direct navigation to `/`
   - Test direct navigation to `/blog`
   - Test direct navigation to `/blog/getting-started`
   - Test invalid URLs (should handle gracefully)

3. **Browser Navigation**
   - Test back/forward buttons
   - Verify URL updates correctly
   - Check page state persistence

### Journey 4: Responsive and Visual Testing
**Goal**: Ensure UI works across different screen sizes and looks consistent
**Path**: Visual consistency across pages

**Steps**:
1. **Desktop Layout**
   - Verify layout on standard desktop resolution
   - Check component spacing and alignment
   - Verify typography and color consistency

2. **Mobile Layout** (if responsive design exists)
   - Test on mobile viewport
   - Check navigation menu behavior
   - Verify content readability

3. **Visual Consistency**
   - Check consistent styling across all pages
   - Verify loading states
   - Test error states

## Test Data Validation

### Expected Blog Posts
From `/public/blog/posts.json`:
1. **Getting Started** - getting-started (react, blog, tutorial tags)
2. **Custom Plugins** - custom-plugins (plugins, development, customization tags)  
3. **Theming Guide** - theming-guide (theming, css, design tags)
4. **Advanced Config** - advanced-config (configuration, production, optimization tags)
5. **Markdown Guide** - markdown-guide (markdown, writing, formatting tags)

### Critical Elements to Verify
- Page titles and headings
- Navigation functionality
- Content loading and display
- Route handling
- Error boundaries
- Loading states
- User feedback elements

## Success Criteria
- All journeys complete without errors
- Navigation is intuitive and responsive
- Content displays correctly
- Search and filtering work as expected
- No broken links or 404 errors
- Consistent visual design
- Good performance (reasonable loading times)