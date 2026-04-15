# LandingBase

A **portfolio-ready** marketplace-style site for showcasing landing page templates. Built with Next.js, TypeScript, Tailwind CSS, shadcn/ui-style primitives, and Framer Motion.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## Overview

LandingBase presents a curated catalog of template previews with:

- **Home** — hero, featured templates, category shortcuts, and a closing CTA  
- **Templates** — category filters, search, sort, and responsive cards  
- **Template detail** — gallery, features, tags, demo link, and a purchase area reserved for future checkout  
- **Contact** — static form UI (ready to wire to an API later)

Data is **local TypeScript** only (no database). There is **no** authentication, admin panel, or payments in this phase.

## Tech stack

| Layer | Choice |
|--------|--------|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI | Radix primitives + [shadcn/ui](https://ui.shadcn.com)-style components (`components/ui`) |
| Motion | [Framer Motion](https://www.framer.com/motion/) (with `prefers-reduced-motion` support) |
| Icons | [Lucide React](https://lucide.dev) |

## Folder structure

```
src/
├── app/                      # App Router
│   ├── layout.tsx            # Root layout, global metadata & fonts
│   ├── globals.css           # Design tokens & Tailwind theme
│   ├── robots.ts             # robots.txt
│   ├── sitemap.ts            # sitemap.xml (static routes + template slugs)
│   ├── not-found.tsx         # 404 page
│   └── (marketing)/          # Route group (URLs unchanged)
│       ├── layout.tsx        # Header + footer shell
│       ├── page.tsx          # Home
│       ├── loading.tsx       # Route loading UI
│       ├── contact/
│       └── templates/
│           ├── page.tsx
│           ├── loading.tsx
│           └── [slug]/
│               ├── page.tsx
│               └── loading.tsx
├── components/
│   ├── layout/               # Header, footer, skip link, page transition
│   ├── marketing/            # Home sections
│   ├── templates/            # Cards, catalog results, detail actions
│   ├── contact/
│   ├── motion/               # Motion provider, FadeIn, stagger helpers
│   └── ui/                   # Button, Card, Input, Sheet, etc.
├── data/
│   └── templates.ts          # Template type, categories, mock data array
└── lib/
    ├── site-config.ts        # Site name, default OG image, getSiteUrl()
    ├── templates.ts          # getAllTemplates, getTemplateBySlug, …
    └── utils.ts              # cn()
```

## Where template data lives

- **Source of truth:** `src/data/templates.ts`  
  - Exports `Template`, `TemplateCategory`, `TEMPLATE_CATEGORIES`, and the `templates` array.
- **Queries:** `src/lib/templates.ts`  
  - Import the array and expose helpers (`getAllTemplates`, `getTemplateBySlug`, `getFeaturedTemplates`, etc.).

## How to add a new template

1. Open `src/data/templates.ts`.
2. Append one object to `templates` with all required fields: `id`, `title`, `slug`, `category`, `shortDescription`, `fullDescription`, `price`, `previewImage`, `gallery`, `features`, `tags`, `isFeatured`, `demoUrl`.
3. Optionally set `stripePriceId` when you integrate payments later.
4. Ensure `slug` is unique and URL-safe. Detail URLs are `/templates/[slug]`.
5. If you add a **new category**, update both the `TemplateCategory` type and the `TEMPLATE_CATEGORIES` array.

The sitemap is generated from slugs automatically (`src/app/sitemap.ts`).

## Environment variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Recommended in production | Canonical origin for SEO (`metadataBase`, sitemap, robots). Example: `https://your-domain.vercel.app` |

Copy `.env.example` to `.env.local` and set values as needed.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Start production server (after `build`) |
| `npm run lint` | ESLint |

## Deploy on Vercel

1. Push the repo to GitHub (or GitLab / Bitbucket).
2. In [Vercel](https://vercel.com), **Import** the repository.
3. Framework preset: **Next.js** (auto-detected).
4. Add **Environment variable**: `NEXT_PUBLIC_SITE_URL` = your production URL (e.g. `https://landingbase.vercel.app`).
5. Deploy. Vercel runs `npm run build` by default.

No custom server or database is required. Remote images use `next.config.ts` `images.remotePatterns` for Unsplash (and optional Picsum).

## SEO & polish (this repo)

- Per-route **metadata** (title, description, canonical, Open Graph, Twitter cards).
- **`robots.ts`** and **`sitemap.ts`** for crawlers.
- **Loading UI** for marketing and template routes.
- **Skip link**, improved **focus rings** on key links, **`aria-current`** on nav, semantic **headings** (e.g. template cards use `h3`).
- **`MotionConfig reducedMotion="user"`** for accessible motion defaults.

## License

Private / portfolio use—adjust as needed for your own deployment.

---

Optional next steps: **Stripe checkout**, a **headless CMS** or **MDX** for template copy, an **admin** to edit JSON or CMS entries, and **analytics**.
