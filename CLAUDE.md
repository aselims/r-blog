# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

@eleventure/r-blog is a pluggable React blog module built with TypeScript. It's designed to be easily integrated into any React application and provides a complete blog system with markdown support, search functionality, tag-based filtering, and an extensible plugin architecture.

## Development Commands

- `npm run build` - Compile TypeScript to JavaScript (outputs to `dist/`)
- `npm run dev` - Run TypeScript compiler in watch mode for development
- `npm run prepublish` - Runs build before publishing (automatic)
- `npm test` - Currently placeholder (echoes "No tests yet")
- `npm run lint` - Currently placeholder (echoes "No linting configured yet")

## Core Architecture

### Component Structure
- **Blog.tsx** - Main entry component that provides BlogProvider context and handles routing
- **BlogProvider/BlogContext** - React context managing blog state, data fetching, and search functionality
- **Components** - Modular UI components (BlogHeader, BlogList, BlogPost, BlogPostCard, BlogFooter, LoadingSpinner, ErrorMessage)
- **Plugin System** - Extensible architecture with PluginManager for adding functionality

### Key Architectural Patterns

1. **Context-Based State Management**: BlogContext centralizes state management with hooks pattern
2. **Plugin Architecture**: PluginManager class enables extensible functionality through hooks system
3. **Custom Data Sources**: Supports custom `fetchPosts` and `fetchPost` functions in BlogConfig
4. **Theme System**: Built-in themes (default, minimal, modern) with custom theme support
5. **Route Integration**: Uses React Router with `useParams` and `useNavigate` for blog navigation

### Data Flow
- Posts metadata loaded from `{postsPath}/posts.json`
- Individual post content fetched from `{postsPath}/{slug}.md`
- Search and filtering handled client-side in BlogContext
- Plugin hooks executed during post rendering and data transformation

### Plugin System
- **Built-in Plugins**: ReadingTimePlugin, SocialSharePlugin, RelatedPostsPlugin
- **Plugin Hooks**: `transformPost`, `renderPostFooter`, `init`, `destroy`
- **Global Instance**: `blogPluginManager` for registering/managing plugins
- **Dependency Management**: Plugins can declare dependencies on other plugins

### TypeScript Configuration
- Target: ES2020 with strict mode enabled
- Output: `dist/` directory with declaration files
- JSX: react-jsx transform
- Module: ESNext with node resolution

## Dependencies & Peer Dependencies

**Peer Dependencies** (must be provided by consuming application):
- react ^18.0.0
- react-dom ^18.0.0
- react-router-dom ^6.0.0 || ^7.0.0

**Direct Dependencies**:
- react-markdown ^10.1.0 (markdown rendering)
- lucide-react ^0.344.0 (icons)