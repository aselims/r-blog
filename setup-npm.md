# NPM Publishing Setup Instructions

## Prerequisites

1. **NPM Account**: Make sure you have an npm account at [npmjs.com](https://www.npmjs.com/)
2. **Organization/Scope**: You need access to the `@eleventure` scope on npm, or change the package name

## Step 1: Login to NPM

```bash
cd ../r-blog
npm login
```

Follow the prompts to enter your npm credentials.

## Step 2: Build the Package

```bash
npm install
npm run build
```

This will:
- Install dependencies
- Compile TypeScript to JavaScript
- Generate type definitions in the `dist/` folder

## Step 3: Test the Package Locally (Optional)

Test the package locally before publishing:

```bash
# Create a test link
npm link

# In another project, test the link
cd /path/to/test-project
npm link @eleventure/r-blog
```

## Step 4: Publish to NPM

### First-time Publish

```bash
# Dry run to see what would be published
npm publish --dry-run

# Publish to npm
npm publish --access public
```

### Subsequent Updates

For updates, increment the version and publish:

```bash
# Update version (patch/minor/major)
npm version patch  # 1.0.0 → 1.0.1
npm version minor  # 1.0.0 → 1.1.0
npm version major  # 1.0.0 → 2.0.0

# Publish the update
npm publish
```

## Step 5: Verify Publication

1. Check your package on npm: `https://www.npmjs.com/package/@eleventure/r-blog`
2. Test installation in a new project:
   ```bash
   npm install @eleventure/r-blog
   ```

## Package Information

- **Package Name**: `@eleventure/r-blog`
- **Current Version**: `1.0.0`
- **Registry**: npm public registry
- **License**: MIT

## Automated Publishing (Optional)

You can set up GitHub Actions for automated publishing on releases:

1. Create `.github/workflows/publish.yml`
2. Add npm token as GitHub secret
3. Automatically publish on version tags

## Troubleshooting

### Error: 403 Forbidden
- You don't have permission to publish to the `@eleventure` scope
- Either get access or change the package name in `package.json`

### Error: Package already exists
- The package name is already taken
- Choose a different name or scope

### Build Errors
- Make sure TypeScript compiles without errors
- Check that all dependencies are properly installed