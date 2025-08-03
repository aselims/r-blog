# Getting Started with R-Blog

*Published on January 15, 2024 by Jane Doe*

Welcome to R-Blog! This guide will help you get started with integrating our powerful blog module into your React application.

## What is R-Blog?

R-Blog is a pluggable, customizable React blog module that can be easily integrated into any React application. It provides:

- 📝 Markdown-based blog posts
- 🔍 Built-in search functionality
- 🏷️ Tag-based filtering
- 📱 Responsive design
- 🔌 Plugin system for extensibility
- 🎨 Customizable themes

## Quick Installation

First, install the package and its peer dependencies:

```bash
npm install @eleventure/r-blog react react-dom react-router-dom
```

## Basic Setup

Here's how to set up a basic blog in your React application:

```tsx
import React from 'react';
import { Blog, BlogConfig } from '@eleventure/r-blog';

const config: BlogConfig = {
  title: 'My Awesome Blog',
  basePath: '/blog',
  postsPath: '/blog',
  enableSearch: true,
  enableTags: true,
  enableShare: true
};

function MyBlog() {
  return <Blog config={config} />;
}

export default MyBlog;
```

## Setting Up Content

Create a `posts.json` file in your public directory:

```json
{
  "posts": [
    {
      "title": "My First Post",
      "slug": "my-first-post",
      "date": "2024-01-15",
      "excerpt": "This is my first blog post!",
      "author": "Your Name",
      "tags": ["intro", "blog"],
      "readTime": "3 min read"
    }
  ]
}
```

Then create corresponding markdown files for each post:

```markdown
# My First Post

Welcome to my blog! This is my first post written in markdown.

## Features

- Easy to write
- Supports code blocks
- Images and links work great

Happy blogging!
```

## Next Steps

Now that you have the basics set up, you can:

1. **Customize the theme** - Choose from built-in themes or create your own
2. **Add plugins** - Extend functionality with the plugin system
3. **Configure routing** - Set up React Router integration
4. **Deploy** - Get your blog live on the web

Check out our other guides for more advanced topics!

---

*Ready to dive deeper? Check out our [Custom Plugins guide](/blog/custom-plugins) next!*