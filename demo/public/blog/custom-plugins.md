# Building Custom Plugins

*Published on January 20, 2024 by John Smith*

The R-Blog plugin system allows you to extend functionality and customize behavior. This guide will teach you how to create your own custom plugins.

## Plugin Architecture

R-Blog uses a hook-based plugin system where plugins can:

- Transform post data
- Render additional UI components
- Add lifecycle hooks
- Declare dependencies on other plugins

## Creating Your First Plugin

Here's a simple plugin that adds a "Last Updated" timestamp to posts:

```tsx
import { BlogPlugin } from '@eleventure/r-blog';

const LastUpdatedPlugin: BlogPlugin = {
  name: 'LastUpdatedPlugin',
  version: '1.0.0',
  description: 'Adds last updated timestamp to posts',
  
  transformPost: (post) => {
    return {
      ...post,
      lastUpdated: new Date().toLocaleDateString()
    };
  },
  
  renderPostFooter: (post) => {
    return (
      <div className="text-sm text-gray-500 mt-4">
        Last updated: {post.lastUpdated}
      </div>
    );
  }
};

export default LastUpdatedPlugin;
```

## Registering Your Plugin

Once you've created your plugin, register it with the plugin manager:

```tsx
import { blogPluginManager } from '@eleventure/r-blog';
import LastUpdatedPlugin from './LastUpdatedPlugin';

// Register the plugin
blogPluginManager.register(LastUpdatedPlugin);
```

## Available Hooks

The plugin system supports several hooks:

### `transformPost(post: BlogPost): BlogPost`
Modify post data before rendering.

### `renderPostHeader(post: BlogPost): React.ReactNode`
Render content in the post header area.

### `renderPostFooter(post: BlogPost): React.ReactNode`
Render content in the post footer area.

### `init(config: BlogConfig): void`
Initialize the plugin when the blog is set up.

### `destroy(): void`
Clean up when the plugin is unregistered.

## Advanced Example: Reading Time Plugin

Here's a more complex plugin that calculates reading time:

```tsx
import { BlogPlugin } from '@eleventure/r-blog';

const ReadingTimePlugin: BlogPlugin = {
  name: 'ReadingTimePlugin',
  version: '1.0.0',
  description: 'Calculates and displays reading time',
  
  transformPost: (post) => {
    const wordsPerMinute = 200;
    const wordCount = post.content?.split(/\s+/).length || 0;
    const readingTime = Math.ceil(wordCount / wordsPerMinute);
    
    return {
      ...post,
      readingTime: `${readingTime} min read`
    };
  },
  
  renderPostHeader: (post) => {
    return (
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <span>📖</span>
        <span>{post.readingTime}</span>
      </div>
    );
  }
};
```

## Plugin Dependencies

Plugins can depend on other plugins:

```tsx
const MyPlugin: BlogPlugin = {
  name: 'MyPlugin',
  version: '1.0.0',
  description: 'My custom plugin',
  dependencies: ['ReadingTimePlugin'], // Requires ReadingTimePlugin
  
  // ... plugin implementation
};
```

## Best Practices

1. **Keep plugins focused** - Each plugin should do one thing well
2. **Handle errors gracefully** - Wrap your code in try-catch blocks
3. **Use TypeScript** - Leverage type safety for better development experience
4. **Test your plugins** - Write unit tests for your plugin logic
5. **Document your hooks** - Clearly document what each hook does

## Built-in Plugins

R-Blog comes with several built-in plugins:

- **ReadingTimePlugin** - Calculates reading time
- **SocialSharePlugin** - Adds social sharing buttons
- **RelatedPostsPlugin** - Shows related posts based on tags

## Plugin Presets

You can also use plugin presets for common configurations:

```tsx
import { applyPluginPreset } from '@eleventure/r-blog';

// Apply the 'standard' preset (includes common plugins)
applyPluginPreset('standard');
```

Available presets:
- `minimal` - Just the basics
- `standard` - Common plugins for most blogs
- `full` - All available plugins

---

*Want to customize the visual appearance? Check out our [Theming Guide](/blog/theming-guide) next!*