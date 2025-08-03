# Advanced Configuration

*Published on February 1, 2024 by Bob Wilson*

Take your R-Blog setup to the next level with advanced configuration options and production-ready best practices.

## Custom Data Sources

Instead of using static JSON files, you can provide custom functions to fetch blog data from APIs, databases, or any other source:

```tsx
const config: BlogConfig = {
  title: 'My Blog',
  basePath: '/blog',
  postsPath: '/blog',
  
  // Custom post fetcher
  fetchPosts: async () => {
    const response = await fetch('/api/posts');
    if (!response.ok) {
      throw new Error('Failed to fetch posts');
    }
    return response.json();
  },
  
  // Custom individual post fetcher
  fetchPost: async (slug) => {
    const response = await fetch(`/api/posts/${slug}`);
    if (!response.ok) {
      throw new Error('Failed to fetch post');
    }
    return response.text();
  }
};
```

## Custom Navigation Handlers

Take control of navigation with custom handlers:

```tsx
const config: BlogConfig = {
  title: 'My Blog',
  basePath: '/blog',
  postsPath: '/blog',
  
  // Custom post click handler
  onPostClick: (slug: string) => {
    // Custom analytics tracking
    gtag('event', 'post_view', {
      post_slug: slug
    });
    
    // Custom navigation logic
    window.history.pushState({}, '', `/blog/${slug}`);
  },
  
  // Custom back navigation
  onNavigateBack: () => {
    // Custom back logic
    window.history.back();
  }
};
```

## Environment-Specific Configuration

Set up different configurations for different environments:

```tsx
const getConfig = (): BlogConfig => {
  const baseConfig = {
    title: 'My Blog',
    basePath: '/blog',
    enableSearch: true,
    enableTags: true,
    enableShare: true
  };

  if (process.env.NODE_ENV === 'production') {
    return {
      ...baseConfig,
      postsPath: '/api/blog',
      fetchPosts: () => fetch('/api/posts').then(r => r.json()),
      fetchPost: (slug) => fetch(`/api/posts/${slug}`).then(r => r.text())
    };
  }

  // Development configuration
  return {
    ...baseConfig,
    postsPath: '/blog'
  };
};
```

## Performance Optimization

### Lazy Loading

Implement lazy loading for better performance:

```tsx
import { lazy, Suspense } from 'react';

const Blog = lazy(() => 
  import('@eleventure/r-blog').then(module => ({ default: module.Blog }))
);

function App() {
  return (
    <Suspense fallback={<div>Loading blog...</div>}>
      <Blog config={config} />
    </Suspense>
  );
}
```

### Caching Strategy

Implement caching for post data:

```tsx
const cache = new Map();

const config: BlogConfig = {
  title: 'My Blog',
  basePath: '/blog',
  postsPath: '/blog',
  
  fetchPosts: async () => {
    const cacheKey = 'posts';
    if (cache.has(cacheKey)) {
      return cache.get(cacheKey);
    }
    
    const posts = await fetch('/api/posts').then(r => r.json());
    cache.set(cacheKey, posts);
    return posts;
  },
  
  fetchPost: async (slug) => {
    const cacheKey = `post-${slug}`;
    if (cache.has(cacheKey)) {
      return cache.get(cacheKey);
    }
    
    const content = await fetch(`/api/posts/${slug}`).then(r => r.text());
    cache.set(cacheKey, content);
    return content;
  }
};
```

## Search Configuration

Enhance search functionality:

```tsx
const config: BlogConfig = {
  title: 'My Blog',
  basePath: '/blog',
  postsPath: '/blog',
  enableSearch: true,
  
  // Custom search implementation
  searchFunction: (posts, query) => {
    const searchTerms = query.toLowerCase().split(' ');
    
    return posts.filter(post => {
      const searchableText = [
        post.title,
        post.excerpt,
        post.author,
        ...(post.tags || [])
      ].join(' ').toLowerCase();
      
      return searchTerms.every(term => 
        searchableText.includes(term)
      );
    });
  }
};
```

## Error Handling

Implement robust error handling:

```tsx
const config: BlogConfig = {
  title: 'My Blog',
  basePath: '/blog',
  postsPath: '/blog',
  
  fetchPosts: async () => {
    try {
      const response = await fetch('/api/posts');
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Failed to fetch posts:', error);
      
      // Fallback to cached data or empty array
      return JSON.parse(localStorage.getItem('cached-posts') || '[]');
    }
  }
};
```

## Analytics Integration

Track blog performance with analytics:

```tsx
import { useEffect } from 'react';
import { useBlog } from '@eleventure/r-blog';

function AnalyticsTracker() {
  const { currentPost } = useBlog();
  
  useEffect(() => {
    if (currentPost) {
      // Track page view
      gtag('config', 'GA_MEASUREMENT_ID', {
        page_title: document.title,
        page_location: window.location.href
      });
    }
  }, [currentPost]);
  
  return null;
}

// Use in your blog setup
function BlogWithAnalytics() {
  return (
    <BlogProvider config={config}>
      <AnalyticsTracker />
      <BlogContent />
    </BlogProvider>
  );
}
```

## SEO Optimization

Enhance SEO with meta tags:

```tsx
import { Helmet } from 'react-helmet-async';
import { useBlog } from '@eleventure/r-blog';

function SEOHead() {
  const { currentPost, posts } = useBlog();
  const { slug } = useParams();
  
  const post = posts.find(p => p.slug === slug);
  
  if (post) {
    return (
      <Helmet>
        <title>{post.title} | My Blog</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary" />
      </Helmet>
    );
  }
  
  return (
    <Helmet>
      <title>My Blog</title>
      <meta name="description" content="Welcome to my blog" />
    </Helmet>
  );
}
```

## Security Considerations

### Content Sanitization

Always sanitize user-generated content:

```tsx
import DOMPurify from 'dompurify';

const config: BlogConfig = {
  title: 'My Blog',
  basePath: '/blog',
  postsPath: '/blog',
  
  fetchPost: async (slug) => {
    const content = await fetch(`/api/posts/${slug}`).then(r => r.text());
    
    // Sanitize HTML content
    return DOMPurify.sanitize(content);
  }
};
```

### Rate Limiting

Implement rate limiting for API calls:

```tsx
class RateLimiter {
  private requests: number[] = [];
  private maxRequests = 10;
  private windowMs = 60000; // 1 minute

  canMakeRequest(): boolean {
    const now = Date.now();
    this.requests = this.requests.filter(time => now - time < this.windowMs);
    
    if (this.requests.length >= this.maxRequests) {
      return false;
    }
    
    this.requests.push(now);
    return true;
  }
}

const rateLimiter = new RateLimiter();

const config: BlogConfig = {
  title: 'My Blog',
  basePath: '/blog',
  postsPath: '/blog',
  
  fetchPosts: async () => {
    if (!rateLimiter.canMakeRequest()) {
      throw new Error('Rate limit exceeded');
    }
    
    return fetch('/api/posts').then(r => r.json());
  }
};
```

## Production Deployment

### Build Optimization

```bash
# Build with optimization
npm run build

# Analyze bundle size
npm install -g webpack-bundle-analyzer
webpack-bundle-analyzer dist/static/js/*.js
```

### CDN Configuration

Serve static assets from a CDN:

```tsx
const config: BlogConfig = {
  title: 'My Blog',
  basePath: '/blog',
  postsPath: process.env.NODE_ENV === 'production' 
    ? 'https://cdn.example.com/blog'
    : '/blog'
};
```

### Health Checks

Implement health checks for your blog API:

```tsx
const config: BlogConfig = {
  title: 'My Blog',
  basePath: '/blog',
  postsPath: '/blog',
  
  fetchPosts: async () => {
    // Health check before fetching
    const healthCheck = await fetch('/api/health');
    if (!healthCheck.ok) {
      throw new Error('Service unavailable');
    }
    
    return fetch('/api/posts').then(r => r.json());
  }
};
```

---

*Need help with markdown formatting? Check out our [Markdown Guide](/blog/markdown-guide)!*