# Theming Your Blog

*Published on January 25, 2024 by Alice Johnson*

Customize the look and feel of your R-Blog with our flexible theming system. Choose from built-in themes or create your own custom theme.

## Built-in Themes

R-Blog comes with three beautiful built-in themes:

### Default Theme
Modern and clean with a professional look.

```tsx
import { Blog, blogThemes } from '@eleventure/r-blog';

const config = {
  title: 'My Blog',
  basePath: '/blog',
  postsPath: '/blog',
  theme: blogThemes.default
};
```

### Minimal Theme
Clean typography with a focus on readability.

```tsx
const config = {
  title: 'My Blog',
  basePath: '/blog',
  postsPath: '/blog',
  theme: blogThemes.minimal
};
```

### Modern Theme
Bold colors and contemporary design.

```tsx
const config = {
  title: 'My Blog',
  basePath: '/blog',
  postsPath: '/blog',
  theme: blogThemes.modern
};
```

## Creating Custom Themes

Define your own theme with custom colors and typography:

```tsx
const customTheme = {
  colors: {
    primary: '#4f46e5',      // Main brand color
    secondary: '#6b7280',    // Secondary elements
    text: '#111827',         // Main text color
    background: '#f9fafb',   // Page background
    accent: '#10b981'        // Accent/highlight color
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
    headingSize: '1.875rem',
    bodySize: '1rem'
  }
};

const config = {
  title: 'My Blog',
  basePath: '/blog',
  postsPath: '/blog',
  theme: customTheme
};
```

## Theme Properties

### Colors
- `primary` - Main brand color (buttons, links)
- `secondary` - Secondary elements (metadata, borders)
- `text` - Main text color
- `background` - Page background color
- `accent` - Accent color (highlights, hover states)

### Typography
- `fontFamily` - Font stack for the entire blog
- `headingSize` - Size for main headings
- `bodySize` - Size for body text

## CSS Customization

For more advanced styling, use the `customStyles` property:

```tsx
const config = {
  title: 'My Blog',
  basePath: '/blog',
  postsPath: '/blog',
  customStyles: {
    header: 'custom-header-class',
    post: 'custom-post-class',
    list: 'custom-list-class'
  }
};
```

Then define your custom CSS:

```css
.custom-header-class {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.custom-post-class {
  font-family: 'Georgia', serif;
  line-height: 1.8;
}

.custom-list-class .post-card {
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
```

## Responsive Design

All themes are fully responsive and work great on:

- 📱 Mobile devices
- 📟 Tablets
- 💻 Desktop computers
- 🖥️ Large screens

## Dark Mode Support

Themes automatically adapt to user's system preference:

```css
@media (prefers-color-scheme: dark) {
  /* Dark mode styles are automatically applied */
}
```

## Theme Examples

### Blog Theme
Perfect for personal blogs:

```tsx
const blogTheme = {
  colors: {
    primary: '#e11d48',
    secondary: '#64748b',
    text: '#1e293b',
    background: '#ffffff',
    accent: '#f59e0b'
  },
  typography: {
    fontFamily: 'Merriweather, serif',
    headingSize: '2.25rem',
    bodySize: '1.125rem'
  }
};
```

### Tech Blog Theme
Great for technical content:

```tsx
const techTheme = {
  colors: {
    primary: '#0ea5e9',
    secondary: '#475569',
    text: '#0f172a',
    background: '#f8fafc',
    accent: '#06b6d4'
  },
  typography: {
    fontFamily: 'JetBrains Mono, monospace',
    headingSize: '1.75rem',
    bodySize: '0.875rem'
  }
};
```

### Magazine Theme
Perfect for content-heavy sites:

```tsx
const magazineTheme = {
  colors: {
    primary: '#dc2626',
    secondary: '#6b7280',
    text: '#111827',
    background: '#ffffff',
    accent: '#059669'
  },
  typography: {
    fontFamily: 'Playfair Display, serif',
    headingSize: '2.5rem',
    bodySize: '1rem'
  }
};
```

## Tips for Custom Themes

1. **Test accessibility** - Ensure good contrast ratios
2. **Consider readability** - Choose fonts that are easy to read
3. **Stay consistent** - Use a limited color palette
4. **Test on devices** - Check how your theme looks on different screen sizes
5. **Performance matters** - Avoid loading too many custom fonts

---

*Ready for advanced setup? Check out our [Advanced Configuration](/blog/advanced-config) guide!*