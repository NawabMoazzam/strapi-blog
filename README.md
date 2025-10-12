# Modern Blog Platform with Next.js and Strapi

A fully responsive, feature-rich blog platform built with Next.js 15, TypeScript, Tailwind CSS, and powered by Strapi CMS for content management.

![Blog Platform Screenshot](./public/logo.png)

## ✨ Features

- **Modern Tech Stack**: Next.js 15 with App Router, TypeScript, and Tailwind CSS
- **Responsive Design**: Optimized for all device sizes
- **Dark/Light Mode**: Theme toggle with next-themes
- **Dynamic Content**: Powered by Strapi CMS backend
- **Rich Content Blocks**: Support for various content types including:
  - Rich text with Markdown
  - Media galleries
  - Quote blocks
  - Image sliders
- **Category Navigation**: Browse posts by categories
- **SEO Optimized**: Built-in sitemap generation

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production

```bash
npm run build
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Radix UI primitives
- **State Management**: React Context API
- **Content Rendering**: React Markdown

### Backend
- **CMS**: Strapi (headless CMS)
- **API**: RESTful API

## 📁 Project Structure

```
/app                  # Next.js App Router
  /about              # About page
  /blog               # Blog pages with dynamic routes
  /category           # Category pages with dynamic routes
/components           # Reusable components
  /blocks             # Content block components
  /ui                 # UI components (buttons, cards, etc.)
/lib                  # Utility functions and types
/public               # Static assets
```

## 🎨 Design Features

- Clean, modern UI with attention to typography and spacing
- Smooth transitions and animations
- Accessible components built with Radix UI primitives
- Responsive navigation with mobile-friendly menu

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop
- Tablet
- Mobile devices

## 🔄 Future Enhancements

- User authentication
- Comments system
- Newsletter subscription
- Search functionality
- Related posts

---

Designed and developed with ❤️