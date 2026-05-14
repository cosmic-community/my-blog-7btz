# My Blog - Creative Portfolio

![App Preview](https://imgix.cosmicjs.com/ac84f6e0-4feb-11f1-8004-49554e815733-autopilot-photo-1506905925346-21bda4d32df4-1778800905542.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern blog application built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). Features posts, authors, and categories with a creative portfolio aesthetic.

## Features

- 📝 Blog posts with rich content and featured images
- 👤 Author profiles with bios and avatars
- 🏷️ Category-based organization with color theming
- 🎨 Modern, responsive design with Tailwind CSS
- ⚡ Server-side rendering for optimal performance
- 🔍 SEO-optimized metadata

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a0658c4b4bc78a77bbdc394&clone_repository=6a065986b4bc78a77bbdc3bc)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories.
>
> User instructions: A blog with posts, authors, and categories"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Blog". The content is managed in Cosmic CMS with the following object types: authors, categories, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A blog with posts, authors, and categories

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Cosmic SDK** - Content management
- **React 19** - UI library

## Getting Started

### Prerequisites
- Bun installed
- Cosmic account with bucket configured

### Installation

1. Clone the repository
2. Install dependencies: `bun install`
3. Add environment variables (automatically configured)
4. Run dev server: `bun run dev`

## Cosmic SDK Examples

```typescript
// Fetch all posts with related data
const response = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app uses three object types:
- **Posts** - Blog articles with author and category relationships
- **Authors** - Writer profiles
- **Categories** - Color-coded post categories

## Deployment Options

Deploy easily to Vercel or Netlify. Make sure to set the environment variables in your hosting platform.

<!-- README_END -->