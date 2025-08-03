# GitHub Repository Setup Instructions

## Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Set repository name: `r-blog`
3. Set description: "A pluggable React blog module for any React application"
4. Choose **Public** repository
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

## Step 2: Connect Local Repository to GitHub

After creating the repository on GitHub, run these commands:

```bash
cd ../r-blog

# Add the remote origin (replace 'eleventure' with your GitHub username/organization)
git remote add origin https://github.com/eleventure/r-blog.git

# Push the code to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Configure Repository Settings

### Topics/Tags
Add these topics to your repository for better discoverability:
- `react`
- `blog`
- `markdown`
- `typescript`
- `plugin`
- `customizable`
- `ui-components`

### Branch Protection (Optional but Recommended)
1. Go to Settings → Branches
2. Add rule for `main` branch
3. Enable "Require pull request reviews before merging"
4. Enable "Require status checks to pass before merging"

### GitHub Pages (Optional)
If you want to host documentation:
1. Go to Settings → Pages
2. Source: Deploy from a branch
3. Branch: main / docs (if you create a docs folder)

## Step 4: Create Release

After pushing to GitHub:

1. Go to Releases
2. Click "Create a new release"
3. Tag version: `v1.0.0`
4. Release title: `@eleventure/r-blog v1.0.0`
5. Description: Copy content from CHANGELOG.md
6. Click "Publish release"

## Repository URL
Your repository will be available at: `https://github.com/eleventure/r-blog`