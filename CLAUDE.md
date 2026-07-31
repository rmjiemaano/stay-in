# CLAUDE.md — Stay-In House / Motel Website

## Project Overview
A high-converting, modern website for a stay-in house / motel. Designed to showcase rooms, amenities, and drive bookings through compelling visuals, catchy copywriting, and seamless UX.

---

## 📋 Session Progress (as of 2026-07-31)

### Completed: Phases 0–8
All core sections built, styled, animated, and passing zero-error builds. The site is feature-complete and ready for deployment (Phase 9).

### Tech Stack (Actual)
| Layer | Version/Details |
|-------|-----------------|
| Next.js | 16.2 (App Router, Turbopack) |
| React | 19 |
| Tailwind | v4 (CSS-based `@theme`, `@tailwindcss/postcss`) |
| Framer Motion | 11 |
| Icons | Lucide React |
| Fonts | Playfair Display + Inter (next/font/google) |
| Forms | Web3Forms (client-side submission) |
| Config | `next.config.ts` with `images.remotePatterns` for Unsplash |

### Design Decisions Made
- **Primary buttons:** Gold/amber (`bg-brand-accent`) for warmth and contrast
- **Border radius:** `rounded-xl` for buttons, `rounded-2xl` for cards
- **Shadows:** `shadow-md` default, `shadow-xl` on hover with `-translate-y` lift
- **Header:** Transparent over hero → `bg-white/95 backdrop-blur-md` on scroll (40px threshold)
- **Logo:** Text-based "Stay-In" in Playfair Display
- **Headline:** "Comfort, Redefined" (comfort-focused, not adventure/nature)
- **"Book Now" CTA:** Scrolls to `#contact` section
- **Pricing format:** "₱500 per night, good for 2 persons"
- **No em dashes** anywhere in copy — all replaced with periods or commas
- **Contact form:** Submits directly to Web3Forms from browser (bypasses Cloudflare)

### Room Pricing (Final)
| Room | Price | Capacity |
|------|-------|----------|
| Budget Room | ₱500/night | 2 persons |
| Standard Room | ₱800/night | 2 persons |
| Family Room | ₱1,200/night | 6 persons |
| Barkada Room | ₱1,500/night | 10 persons |

### Files Created (complete list)
```
.env.local                          ← Web3Forms API key
next.config.ts                      ← Unsplash remotePatterns
src/app/layout.tsx                  ← Metadata, fonts, Header, Footer, StructuredData
src/app/page.tsx                    ← Hero → Rooms → Amenities → Gallery → About → Testimonials → Contact → BookingCTA
src/app/not-found.tsx               ← Custom 404 "Lost in the mountains?"
src/app/loading.tsx                 ← Animated skeleton loader
src/app/globals.css                 ← Tailwind v4 @theme (brand colors, fonts, scrollbar)
src/app/api/contact/route.ts        ← Rate-limited API route (fallback; form uses client-side now)
src/components/layout/Header.tsx    ← Transparent→solid scroll, hamburger, nav
src/components/layout/MobileMenu.tsx ← Animated slide-out panel
src/components/layout/Footer.tsx    ← 3-column dark footer with contact links
src/components/layout/StructuredData.tsx ← JSON-LD LodgingBusiness schema
src/components/ui/Button.tsx        ← 4 variants, 3 sizes, lift+shadow hover
src/components/ui/Card.tsx          ← Compound card (Card, CardImage, CardBody, CardLink)
src/components/ui/Container.tsx     ← max-w-7xl wrapper
src/components/ui/SectionHeading.tsx ← Eyebrow + heading + subtitle
src/components/ui/Badge.tsx         ← Pill badge (accent/primary/neutral)
src/components/ui/LazyImage.tsx     ← next/image + loading pulse
src/components/ui/FadeInSection.tsx ← Scroll-triggered motion.div
src/components/sections/Hero.tsx    ← Full-bleed, "Comfort, Redefined", CTAs, scroll chevron
src/components/sections/Rooms.tsx   ← 4 clickable room cards → detail modal with image gallery
src/components/sections/Amenities.tsx ← 18 amenities, 4 color-coded categories
src/components/sections/Gallery.tsx ← 8 photos, masonry grid, clickable lightbox
src/components/sections/About.tsx   ← Remejie's story, stat cards, dark section
src/components/sections/Testimonials.tsx ← 5 reviews, animated carousel, auto-advance
src/components/sections/Contact.tsx ← Web3Forms form + phone/email contact cards
src/components/sections/BookingCTA.tsx ← Collapsible floating bottom bar
src/data/rooms.ts                   ← 4 rooms with 3 images each
src/data/amenities.ts               ← 4 categories (Room Comforts, Outdoor, Services, Kitchen & Dining)
src/data/testimonials.ts            ← 5 guest reviews
src/lib/constants.ts                ← BUSINESS, SITE, NAV_LINKS
src/lib/utils.ts                    ← cn(), formatPHP(), formatPhone()
public/sitemap.xml                  ← Static sitemap
public/robots.txt                   ← Allow all, sitemap pointer
```

### Build Status
- **TypeScript:** ✅ Zero errors
- **ESLint:** ✅ Zero warnings
- **Next.js build:** ✅ Compiled successfully (Turbopack)
- **Routes:** `/` (static), `/_not-found` (static), `/api/contact` (dynamic)

### Remaining (Phase 9 — Deployment)
- Push to GitHub
- Connect to Vercel and deploy
- Configure custom domain (if available)
- Replace placeholder Unsplash images with real property photos
- Replace placeholder room/amenity data with real content
- Replace `https://stay-in.vercel.app` metadataBase URL with real domain

### TODO / Known Placeholders
- All images are Unsplash placeholders — swap with real photos
- Room names, pricing, descriptions are placeholder — update with real data
- Amenity list may need adjustments for actual facilities
- Testimonials are fictional — replace with real guest reviews
- OG image (`/og-image.jpg`) doesn't exist yet — generate one
- Favicon is default Next.js — replace with custom icon
- `BUSINESS.address` is empty — add real address when available
- Google Search Console submission not yet done

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14+ (App Router) |
| UI Library | React 18+ |
| Styling | Tailwind CSS 3.4+ |
| Animations | Framer Motion 11+ |
| Icons | Lucide React |
| Fonts | Google Fonts (via `next/font`) |
| Deployment | Vercel (one-click) |

---

## Build & Development Commands

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Production
npm run build        # Production build
npm run start        # Start production server

# Linting & Type Checking
npm run lint         # Run ESLint
npx tsc --noEmit     # Type check without emitting
```

---

## Project Architecture (App Router)

```
src/
├── app/
│   ├── layout.tsx          # Root layout (metadata, fonts, providers)
│   ├── page.tsx            # Home page (hero, rooms, amenities, contact)
│   ├── not-found.tsx       # Custom 404
│   ├── globals.css         # Tailwind directives + CSS custom properties
│   └── api/
│       └── contact/        # Optional: contact form API route
│           └── route.ts
├── components/
│   ├── layout/
│   │   ├── Header.tsx      # Sticky nav with logo + CTA
│   │   ├── Footer.tsx      # Contact info, social links, sitemap
│   │   └── MobileMenu.tsx  # Slide-out mobile nav
│   ├── sections/
│   │   ├── Hero.tsx        # Full-bleed hero with headline + booking CTA
│   │   ├── Rooms.tsx        # Room cards with image galleries
│   │   ├── Amenities.tsx   # Icon-grid amenity showcase
│   │   ├── About.tsx       # Brief story / owner message
│   │   ├── Gallery.tsx     # Photo grid or carousel
│   │   ├── Testimonials.tsx # Guest reviews carousel
│   │   ├── Contact.tsx     # Contact form + embedded map
│   │   └── BookingCTA.tsx  # Floating / inline booking call-to-action
│   └── ui/
│       ├── Button.tsx       # Reusable button variants
│       ├── Card.tsx         # Room / amenity card wrapper
│       ├── SectionHeading.tsx
│       ├── Badge.tsx
│       └── LazyImage.tsx    # Optimized image with blur placeholder
├── hooks/
│   ├── useScrollProgress.ts
│   ├── useInView.ts
│   └── useMediaQuery.ts
├── lib/
│   ├── constants.ts         # Site-wide constants (phone, email, address)
│   ├── metadata.ts          # SEO metadata generators
│   └── utils.ts             # cn() helper, formatters
└── data/
    ├── rooms.ts             # Room data (name, desc, price, images, capacity)
    ├── amenities.ts         # Amenity list (icon, name, description)
    └── testimonials.ts      # Guest testimonials
```

---

## Design Theme & Guidelines

### Brand Personality
- **Feel:** Premium, relaxing, warm, resort-like
- **Tone:** Welcoming but polished — "casual luxury"
- **Keywords:** Escape, comfort, nature, tranquility, modern

### Color Palette
| Role | Color | Tailwind |
|------|-------|----------|
| Primary | Deep Teal / Forest Green | `teal-700` → `teal-900` |
| Accent | Warm Gold / Amber | `amber-400` → `amber-500` |
| Neutral Light | Warm off-white / cream | `stone-50`, `stone-100` |
| Neutral Dark | Charcoal / near-black | `stone-800`, `stone-900` |
| Text Body | Dark gray | `stone-700` |
| Text Heading | Near-black | `stone-900` |

### Typography
- **Headings:** `Playfair Display` (serif, elegant) via `next/font/google`
- **Body:** `Inter` (sans-serif, clean) via `next/font/google`
- **Scale:** Use Tailwind's `text-4xl` through `text-7xl` for hero headlines

### Imagery
- High-quality, warm-toned photography
- Room shots: bright, airy, showing space + natural light
- All `<img>` tags must have descriptive `alt` text
- Use `next/image` with blur placeholders for above-fold images

### Spacing
- Generous whitespace — sections have `py-20` to `py-32`
- Max content width: `max-w-7xl` (1280px)

---

## SEO Strategy

- **Metadata API:** Every page exports a `metadata` object (title, description, openGraph, twitter)
- **Semantic HTML:** Proper heading hierarchy (`h1` → `h2` → `h3`), `<section>`, `<nav>`, `<main>`
- **Structured Data:** JSON-LD for `LocalBusiness` / `Hotel` schema on the home page
- **Image Optimization:** `next/image` everywhere, descriptive `alt` text on all images
- **Performance:** Lazy-load below-fold images, minimize layout shift, target Lighthouse 90+
- **Sitemap & Robots:** `sitemap.xml` and `robots.txt` generated or static in `app/`

---

## Owner / Business Contact Info

| Field | Value |
|-------|-------|
| **Owner Name** | Remejie Maano |
| **Phone** | 09976873572 |
| **Email** | remejiemaano17@gmail.com |

> These values must be referenced from `src/lib/constants.ts` — never hardcoded inline in components.

---

## CRITICAL OPERATIONAL RULE

### 🛑 Ask First, Implement Second

**Before writing ANY significant code, creating a new component, building a section, or implementing a feature:**

1. **Pause** — do not jump straight into coding.
2. **Ask clarifying questions** about:
   - Design choices (colors, layout, typography preferences)
   - Copy / headlines / taglines
   - Image selection & placement
   - Animation style & intensity preferences
   - Content structure (what rooms, what amenities, what pricing to show)
   - Any specific features or behavior the owner wants
3. **Wait for explicit approval** before writing code.
4. **Only then implement** based on the confirmed direction.

> **Exceptions:** Bug fixes, typos, linting/formatting, and trivial one-line changes do not require pre-approval. "Significant" means: new components, new pages, layout changes, styling overhauls, copy changes, new dependencies, or anything that affects the user-facing output.

---

## Framer Motion Guidelines

- Use `AnimatePresence` for mount/unmount animations
- Stagger children with `staggerChildren` for list reveals
- Keep animations subtle and performant — `opacity`, `y`, `scale` only (avoid layout-triggering properties)
- Respect `prefers-reduced-motion` via `useReducedMotion()`
- Scroll-triggered reveals: use `whileInView` with `once: true`

---

## Component Rules

- **Client Components:** Add `"use client"` only when using hooks, state, effects, event handlers, or Framer Motion. Prefer Server Components by default.
- **Props:** Every component must have a typed `Props` interface.
- **Exports:** Named exports for UI components, default exports for page/layout components.
- **No anonymous default exports.**
