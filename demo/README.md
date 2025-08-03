# R-Blog Demo

This is a demo application showcasing the `@eleventure/r-blog` package in action.

## Features Demonstrated

- ✅ Basic blog setup with React Router
- ✅ Markdown blog posts with sample content
- ✅ Search and tag filtering
- ✅ Responsive design
- ✅ Custom theming
- ✅ Multiple sample posts with rich content

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the demo directory:
```bash
cd demo
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the displayed URL (usually `http://localhost:5173`)

## What's Included

### Sample Blog Posts

The demo includes 5 comprehensive blog posts:

- **Getting Started with R-Blog** - Basic setup and installation guide
- **Building Custom Plugins** - Plugin development tutorial
- **Theming Your Blog** - Theme customization guide
- **Advanced Configuration** - Production-ready configuration
- **Working with Markdown** - Markdown formatting guide

### Demo Features

- **Home Page** - Landing page showcasing R-Blog features
- **Blog List** - Browse all posts with search and tag filtering
- **Individual Posts** - Full post view with markdown rendering
- **Navigation** - Seamless routing between home and blog
- **Responsive Design** - Works on all device sizes

### File Structure

```
demo/
├── public/
│   └── blog/
│       ├── posts.json          # Blog post metadata
│       ├── getting-started.md  # Sample blog posts
│       ├── custom-plugins.md
│       ├── theming-guide.md
│       ├── advanced-config.md
│       └── markdown-guide.md
├── src/
│   ├── App.tsx                 # Main app with routing
│   ├── main.tsx               # React entry point
│   └── index.css              # Styles
├── package.json               # Dependencies
└── vite.config.ts            # Vite configuration
```

## Testing the Blog

1. **Browse Posts**: Visit `/blog` to see all posts
2. **Search**: Use the search bar to find specific content
3. **Filter by Tags**: Click on tags to filter posts
4. **Read Posts**: Click on any post to read the full content
5. **Navigation**: Use the back button or navigation to return to the list

## Customization

### Changing the Theme

Edit `src/App.tsx` and modify the config:

```tsx
const config: BlogConfig = {
  // ... other config
  theme: blogThemes.minimal // or blogThemes.modern
};
```

### Adding New Posts

1. Add post metadata to `public/blog/posts.json`
2. Create a corresponding `.md` file in `public/blog/`
3. The blog will automatically pick up the new content

### Custom Styling

Edit `src/index.css` to customize the appearance beyond themes.

## Production Build

```bash
npm run build
npm run preview
```

## Integration Guide

This demo shows how to integrate R-Blog into an existing React application. Key points:

1. **Routing**: Set up React Router routes for `/blog` and `/blog/:slug`
2. **Configuration**: Create a `BlogConfig` object with your settings
3. **Content**: Organize your blog content in the public directory
4. **Theming**: Choose from built-in themes or create custom themes

## Next Steps

- Explore the source code to understand the integration
- Try modifying the configuration options
- Add your own blog posts
- Experiment with custom themes
- Consider adding plugins for additional functionality

For more information, see the main [R-Blog documentation](../README.md).