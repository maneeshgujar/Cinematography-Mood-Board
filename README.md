# 🎬 Cinematography Mood Board

A modern web application that generates visual inspiration for film scenes by searching cinematic keywords and displaying curated images from the Unsplash API. Built with Next.js, TypeScript, and Tailwind CSS for a seamless server-side rendering experience.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Architecture & Rendering Strategy](#architecture--rendering-strategy)
- [Installation](#installation)
- [Usage](#usage)
- [Environment Variables](#environment-variables)
- [Technologies](#technologies)
- [Learn More](#learn-more)

## ✨ Features

- **🔍 Dynamic Search**: Enter custom keywords to instantly search for cinematic images via Unsplash API
- **📱 Pre-built Mood Pages**: 12 curated cinematic styles (Neon Noir, Cyberpunk, Anamorphic, etc.) with pre-generated static pages
- **⚡ Hybrid Rendering**: Combines SSR for dynamic searches and SSG for performance
- **🎨 Responsive Design**: Tailwind CSS for modern, mobile-friendly UI
- **📊 Image Gallery**: Beautiful grid layout with clickable cards linking to Unsplash
- **🔗 Dynamic SEO**: Automatic metadata generation for search engines

## 📁 Project Structure

```
cinematography-mood-board/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout wrapper for all pages
│   │   ├── page.tsx                # Home page - dynamic search (/)
│   │   ├── globals.css             # Global Tailwind styles
│   │   └── mood/
│   │       └── [keyword]/
│   │           └── page.tsx        # Dynamic mood pages (/mood/[keyword])
│   ├── components/
│   │   ├── SiteHeader.tsx          # App header with search bar
│   │   ├── SearchBar.tsx           # Search input component
│   │   ├── MoodBoard.tsx           # Photo grid container
│   │   ├── ImageCard.tsx           # Individual image card
│   │   ├── KeywordChips.tsx        # Pre-built keyword buttons
│   │   └── EmptyState.tsx          # Fallback UI for no results
│   └── lib/
│       ├── unsplash.ts            # Unsplash API integration
│       └── keywords.ts            # Cinematic keyword definitions
├── public/                         # Static assets
├── next.config.ts                 # Next.js configuration
├── tsconfig.json                  # TypeScript configuration
├── tailwind.config.ts             # Tailwind CSS configuration
├── postcss.config.mjs             # PostCSS configuration
└── package.json                   # Project dependencies

```

## 🏗️ Architecture & Rendering Strategy

This application implements a **hybrid rendering strategy** for optimal performance and user experience:

### **1. Home Page (`src/app/page.tsx`) - Server-Side Rendering (SSR)**

**Rendering Mode**: `force-dynamic`

```typescript
export const dynamic = "force-dynamic";
```

- **When**: Every page request is rendered fresh on the server
- **Why**: Provides real-time search results for user queries
- **Data Flow**:
  1. User enters keyword in search bar
  2. Browser sends request with `?q=keyword` query parameter
  3. Server receives search params
  4. `searchPhotos(keyword)` fetches latest images from Unsplash API
  5. React component renders with fresh results
  6. HTML is sent to browser

- **Pros**: Always up-to-date results, unlimited search keywords
- **Cons**: Slower response time (API call required), more server load

---

### **2. Mood Pages (`src/app/mood/[keyword]/page.tsx`) - Static Site Generation (SSG)**

**Key Features**:

```typescript
export const dynamicParams = true;

export function generateStaticParams() {
  return CINEMATIC_KEYWORDS.map((keyword) => ({ keyword: keyword.slug }));
}

// In searchPhotos call:
const result = await searchPhotos(entry.query, { revalidate: false });
```

- **When**: Pages are pre-built at **build time** for all 12 cinematic keywords
- **Why**: Lightning-fast performance, CDN-friendly, predictable results
- **Data Flow**:
  1. During `npm run build`, Next.js generates `/mood/neon-noir`, `/mood/cyberpunk`, etc.
  2. Each page's images are fetched once and baked into static HTML
  3. User visits `/mood/[keyword]` → serves pre-built HTML from CDN instantly
  4. No server computation required

- **What `dynamicParams = true` Does**:
  - Allows custom URLs like `/mood/custom-keyword` (not pre-built)
  - First visit: rendered on-demand and cached
  - Subsequent visits: served from cache
  - Unknown slugs trigger the 404 page via `notFound()`

- **Pros**: Instant page loads, reduced server cost, CDN-optimized
- **Cons**: Limited to pre-defined keywords, images are static (not real-time)

---

### **Rendering Comparison Table**

| Aspect             | Home Page (SSR)      | Mood Pages (SSG)                           |
| ------------------ | -------------------- | ------------------------------------------ |
| **URL**            | `/` or `/?q=keyword` | `/mood/neon-noir`, `/mood/cyberpunk`, etc. |
| **Generation**     | On every request     | At build time                              |
| **Search**         | Any custom keyword   | Only 12 pre-built moods                    |
| **Speed**          | Medium (API call)    | Lightning-fast (CDN)                       |
| **Data Freshness** | Always fresh         | Static (not updated)                       |
| **Server Load**    | High                 | Low                                        |

---

### **3. Metadata & SEO (`generateMetadata`)**

Both pages use Next.js `generateMetadata` for dynamic SEO:

```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const { keyword } = await params;
  const entry = keywordFromSlug(keyword);
  const label = entry?.label ?? keyword.replace(/-/g, " ");
  return { title: `${label} · Cinematography Mood Board` };
}
```

- Each page gets a unique, SEO-friendly title
- Inherited from root layout's metadata template

---

## 🚀 Installation

### Prerequisites

- Node.js 16+ or higher
- npm, yarn, pnpm, or bun

### Steps

1. **Clone the repository** (or extract the project folder):

   ```bash
   cd cinematography-mood-board
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Set up environment variables** (see [Environment Variables](#environment-variables) section)

4. **Run the development server**:

   ```bash
   npm run dev
   ```

5. **Open your browser**:
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - You'll see the Cinematography Mood Board homepage

6. **Build for production** (optional):
   ```bash
   npm run build
   npm start
   ```

## 📖 Usage

### **As an End User**

1. **Search by Keyword**:
   - Type any cinematic mood in the search bar (e.g., "neon noir", "cyberpunk", "anamorphic")
   - Press Enter or click the search button
   - Results load server-side and display in a grid layout

2. **Browse Pre-built Moods**:
   - Click on the keyword chips (pre-built options) to instantly jump to curated mood pages
   - Examples: "Neon Noir", "Cyberpunk", "Film Noir", "Golden Hour", etc.
   - These pages load instantly from static cache

3. **View Images**:
   - Click any image card to open it on Unsplash
   - View photographer credits and metadata
   - Save or download images directly from Unsplash

4. **Share Moods**:
   - Mood page URLs are shareable: `/mood/neon-noir`, `/mood/cyberpunk`, etc.
   - Each mood has a unique, SEO-friendly page title

---

### **As a Developer**

#### **Adding a New Cinematic Keyword**

Edit `src/lib/keywords.ts`:

```typescript
export const CINEMATIC_KEYWORDS: CinematicKeyword[] = [
  // ... existing keywords
  { slug: "your-mood", label: "Your Mood", query: "your query terms" },
];
```

Then rebuild:

```bash
npm run build
```

A new static page `/mood/your-mood` will be generated.

#### **Modifying Components**

- **Search Bar**: `src/components/SearchBar.tsx`
- **Image Grid**: `src/components/MoodBoard.tsx`, `src/components/ImageCard.tsx`
- **Header**: `src/components/SiteHeader.tsx`
- **Empty State**: `src/components/EmptyState.tsx`

#### **Adjusting Styles**

- Global styles: `src/app/globals.css`
- Tailwind config: `tailwind.config.ts`
- All components use Tailwind utility classes

#### **Modifying Unsplash API Settings**

Edit `src/lib/unsplash.ts`:

- `perPage`: Number of images per search (default: 24)
- `revalidate`: Cache duration in seconds (only for SSR, home page)

## 🔐 Environment Variables

Create a `.env.local` file in the project root with:

```env
UNSPLASH_ACCESS_KEY=your_unsplash_api_key_here
```

### How to Get Your Unsplash API Key

1. Go to [Unsplash Developers](https://unsplash.com/developers)
2. Sign up or log in
3. Create a new application
4. Copy your **Access Key**
5. Paste it into `.env.local` as shown above

**Important**: Never commit `.env.local` to version control. The `.gitignore` file should already exclude it.

## 🛠️ Technologies

- **[Next.js 15](https://nextjs.org)** - React framework with App Router
- **[React 19](https://react.dev)** - UI library
- **[TypeScript](https://www.typescriptlang.org)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com)** - Utility-first CSS framework
- **[Unsplash API](https://unsplash.com/developers)** - Image data source
- **[Vercel Geist Font](https://vercel.com/font)** - Modern sans-serif typeface

## 🔗 Learn More

Understand the key concepts used in this project:

- **[Next.js App Router](https://nextjs.org/docs/app)** - File-based routing system
- **[Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)** - React components that render on the server
- **[Static Generation (SSG)](https://nextjs.org/docs/app/building-your-application/rendering/static-and-dynamic-rendering#static-rendering-default)** - Pre-render pages at build time
- **[Dynamic Rendering (SSR)](https://nextjs.org/docs/app/building-your-application/rendering/static-and-dynamic-rendering#dynamic-rendering)** - Render pages on each request
- **[generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params)** - Define dynamic route segments to pre-render
- **[generateMetadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)** - Create dynamic SEO metadata
- **[Unsplash API Reference](https://unsplash.com/developers)** - Image API documentation

## 📝 License

This project is open source and available under the MIT License.

## 🙋 Support

For questions or issues, check the [Next.js Documentation](https://nextjs.org/docs) or the [Unsplash API Docs](https://unsplash.com/developers).
