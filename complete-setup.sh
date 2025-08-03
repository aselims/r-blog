#!/bin/bash

echo "🚀 @eleventure/r-blog Setup Script"
echo "=================================="

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    print_error "package.json not found. Please run this script from the r-blog directory."
    exit 1
fi

# Check package name
PACKAGE_NAME=$(node -p "require('./package.json').name")
if [ "$PACKAGE_NAME" != "@eleventure/r-blog" ]; then
    print_error "Expected package name '@eleventure/r-blog', found '$PACKAGE_NAME'"
    exit 1
fi

print_status "Setting up @eleventure/r-blog for publishing..."

# Step 1: Install dependencies
print_status "Installing dependencies..."
if npm install; then
    print_success "Dependencies installed"
else
    print_error "Failed to install dependencies"
    exit 1
fi

# Step 2: Build the project
print_status "Building the project..."
if npm run build; then
    print_success "Project built successfully"
else
    print_error "Build failed"
    exit 1
fi

# Step 3: Check if git is initialized
if [ ! -d ".git" ]; then
    print_status "Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit: @eleventure/r-blog v1.0.0"
    print_success "Git repository initialized"
fi

# Step 4: Check git status
print_status "Checking git status..."
if [ -n "$(git status --porcelain)" ]; then
    print_warning "You have uncommitted changes. Consider committing them."
    git status --short
fi

# Step 5: Instructions for GitHub
echo ""
print_status "Next steps for GitHub:"
echo "1. Create a new repository at https://github.com/new"
echo "   - Repository name: r-blog"
echo "   - Description: A pluggable React blog module for any React application"
echo "   - Make it public"
echo "   - Don't initialize with README (we already have one)"
echo ""
echo "2. After creating the repository, run:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/r-blog.git"
echo "   git branch -M main"
echo "   git push -u origin main"

# Step 6: Instructions for NPM
echo ""
print_status "Next steps for NPM:"
echo "1. Make sure you have an npm account and are logged in:"
echo "   npm login"
echo ""
echo "2. If you don't have access to @eleventure scope, either:"
echo "   a) Request access to the @eleventure organization, or"
echo "   b) Change the package name in package.json to your own scope"
echo ""
echo "3. Publish to npm:"
echo "   npm publish --access public"

# Step 7: Test the package
echo ""
print_status "Testing package contents..."
if npm pack --dry-run > /dev/null 2>&1; then
    print_success "Package contents look good"
    echo ""
    echo "Package will include:"
    npm pack --dry-run | grep -E '^\s+[^/]+$' | sed 's/^/  - /'
else
    print_warning "Could not verify package contents"
fi

echo ""
print_success "Setup complete! 🎉"
echo ""
echo "Your @eleventure/r-blog package is ready for publishing!"
echo ""
echo "📁 Project structure:"
echo "├── src/                 # Source code"
echo "├── dist/                # Built files (after npm run build)"
echo "├── examples/            # Usage examples"
echo "├── package.json         # Package configuration"
echo "├── README.md            # Documentation"
echo "├── setup-github.md      # GitHub setup instructions"
echo "└── setup-npm.md         # NPM publishing instructions"
echo ""
echo "🔗 Useful links:"
echo "• Documentation: ./README.md"
echo "• GitHub setup: ./setup-github.md"
echo "• NPM setup: ./setup-npm.md"