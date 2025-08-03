# Working with Markdown

*Published on February 5, 2024 by Sarah Brown*

Master markdown formatting for your blog posts with this comprehensive guide and examples.

## Basic Formatting

### Headers

```markdown
# H1 Header
## H2 Header
### H3 Header
#### H4 Header
##### H5 Header
###### H6 Header
```

### Text Formatting

```markdown
**Bold text**
*Italic text*
***Bold and italic***
~~Strikethrough~~
`Inline code`
```

**Bold text**  
*Italic text*  
***Bold and italic***  
~~Strikethrough~~  
`Inline code`

### Links and Images

```markdown
[Link text](https://example.com)
[Link with title](https://example.com "Link title")

![Alt text](image.jpg)
![Alt text with title](image.jpg "Image title")
```

## Lists

### Unordered Lists

```markdown
- Item 1
- Item 2
  - Nested item 1
  - Nested item 2
- Item 3
```

- Item 1
- Item 2
  - Nested item 1
  - Nested item 2
- Item 3

### Ordered Lists

```markdown
1. First item
2. Second item
   1. Nested item 1
   2. Nested item 2
3. Third item
```

1. First item
2. Second item
   1. Nested item 1
   2. Nested item 2
3. Third item

## Code Blocks

### Inline Code

Use backticks for `inline code`.

### Code Blocks

```markdown
\`\`\`javascript
function greet(name) {
  console.log(`Hello, ${name}!`);
}

greet('World');
\`\`\`
```

```javascript
function greet(name) {
  console.log(`Hello, ${name}!`);
}

greet('World');
```

### Supported Languages

R-Blog supports syntax highlighting for many languages:

```typescript
interface BlogPost {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  author: string;
  tags: string[];
}
```

```python
def calculate_reading_time(content: str) -> str:
    words = len(content.split())
    minutes = max(1, round(words / 200))
    return f"{minutes} min read"
```

```css
.blog-post {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  line-height: 1.6;
}
```

## Tables

```markdown
| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Row 1    | Data     | More data |
| Row 2    | Data     | More data |
```

| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Row 1    | Data     | More data |
| Row 2    | Data     | More data |

## Blockquotes

```markdown
> This is a blockquote.
> It can span multiple lines.
>
> And include multiple paragraphs.
```

> This is a blockquote.
> It can span multiple lines.
>
> And include multiple paragraphs.

## Horizontal Rules

```markdown
---
```

---

## Advanced Features

### Task Lists

```markdown
- [x] Completed task
- [ ] Incomplete task
- [ ] Another incomplete task
```

- [x] Completed task
- [ ] Incomplete task
- [ ] Another incomplete task

### Footnotes

```markdown
Here's a sentence with a footnote[^1].

[^1]: This is the footnote content.
```

### Abbreviations

```markdown
*[HTML]: Hyper Text Markup Language
*[CSS]: Cascading Style Sheets

The HTML and CSS specifications are maintained by W3C.
```

## Tips for Better Blog Posts

### 1. Use Descriptive Headers

Instead of:
```markdown
## Step 1
## Step 2
```

Use:
```markdown
## Installing Dependencies
## Configuring the Blog
```

### 2. Include Code Examples

Always provide working code examples:

```tsx
import { Blog, BlogConfig } from '@eleventure/r-blog';

const config: BlogConfig = {
  title: 'My Blog',
  basePath: '/blog',
  postsPath: '/blog'
};

export default function MyBlog() {
  return <Blog config={config} />;
}
```

### 3. Use Callouts for Important Information

> **💡 Tip**: Use blockquotes to highlight important tips and warnings.

> **⚠️ Warning**: Always test your code before deploying to production.

> **📝 Note**: This feature requires React 18 or higher.

### 4. Break Up Long Content

Use headers, lists, and whitespace to make your content scannable:

- Break long paragraphs into shorter ones
- Use bullet points for lists
- Add code examples
- Include images where helpful

### 5. Link to Related Content

Always link to related posts and external resources:

- [Getting Started Guide](/blog/getting-started)
- [Plugin Development](/blog/custom-plugins)
- [Official React Documentation](https://react.dev)

## Markdown Extensions

R-Blog supports several markdown extensions:

### Math Expressions

```markdown
$$
E = mc^2
$$

Inline math: $x = \frac{-b \pm \sqrt{b^2-4ac}}{2a}$
```

### Emoji Support

```markdown
:rocket: :sparkles: :heart: :fire:
```

🚀 ✨ ❤️ 🔥

### Keyboard Keys

```markdown
Press <kbd>Ctrl</kbd> + <kbd>C</kbd> to copy.
```

Press <kbd>Ctrl</kbd> + <kbd>C</kbd> to copy.

## Best Practices

1. **Keep it simple** - Don't overuse formatting
2. **Be consistent** - Use the same formatting patterns throughout
3. **Test your markdown** - Preview before publishing
4. **Use proper spacing** - Add blank lines between sections
5. **Optimize for readability** - Consider your audience

## Troubleshooting

### Common Issues

**Images not showing?**
- Check the image path is correct
- Ensure images are in the public directory
- Use relative paths from the public folder

**Code highlighting not working?**
- Make sure you specify the language after the opening backticks
- Check that the language is supported

**Links not working?**
- Verify the URL is correct
- For internal links, use the full path from your blog's base path

---

*Want to learn more? Check out our other guides or visit the [R-Blog documentation](https://github.com/eleventure/r-blog)!*