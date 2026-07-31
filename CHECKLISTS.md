# CHECKLISTS.md — Development Roadmap

Track progress by checking off each item. Each phase must be completed and verified before moving to the next.

---

## 🔴 Phase 0 — Project Scaffolding

> **Goal:** Initialized Next.js project with all dependencies installed and configured.

- [x] **0.1** Run `npx create-next-app@latest` with App Router, TypeScript, Tailwind, ESLint
- [x] **0.2** Install dependencies:
  - `framer-motion`
  - `lucide-react`
  - `clsx` + `tailwind-merge`
  - `zod` (for form validation)
- [x] **0.3** Set up `next/font/google` for Playfair Display + Inter in root layout
- [x] **0.4** Tailwind v4 CSS-based `@theme` config (modern approach, no tailwind.config.ts needed)
- [x] **0.5** Create directory structure: `src/components/{layout,sections,ui}`, `src/hooks`, `src/lib`, `src/data`
- [x] **0.6** Create `src/lib/utils.ts` with `cn()` helper
- [x] **0.7** Create `src/lib/constants.ts` with owner contact info
- [x] **0.8** Configure `next.config.ts` with Unsplash remotePatterns
- [x] **0.9** Set up `src/app/globals.css` with Tailwind v4 @theme + CSS custom properties
- [x] **0.10** Verify: `npm run dev` starts without errors

---

## 🟠 Phase 1 — Design System & Shared Components

> **Goal:** Reusable UI primitives and design tokens built. Every section in later phases uses these.

- [x] **1.1** Design tokens finalized via Tailwind v4 CSS @theme (colors, spacing, shadows, border-radius)
- [x] **1.2** `Button` component — variants: primary (gold), secondary (teal), outline, ghost; sizes: sm, md, lg
- [x] **1.3** `SectionHeading` component — eyebrow text + heading + optional subtitle
- [x] **1.4** `Card` component — compound card (Card, CardImage, CardBody, CardLink)
- [x] **1.5** `Badge` component — pill label (accent/primary/neutral)
- [x] **1.6** `LazyImage` component — wraps `next/image` with loading pulse animation
- [x] **1.7** `FadeInSection` wrapper — reusable scroll-triggered `motion.div`, respects prefers-reduced-motion
- [x] **1.8** `Container` layout component — `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- [x] **1.9** Verify: All components have typed props, proper exports, and work responsively

---

## 🟡 Phase 2 — Layout Shell

> **Goal:** Persistent layout (header + footer) that wraps all pages. Navigation and branding in place.

- [x] **2.1** `Header` — sticky top nav with:
  - Playfair "Stay-In" text logo
  - Desktop nav links (Home, Rooms, Amenities, Gallery, Contact)
  - "Book Now" CTA button (scrolls to #contact)
  - Transparent → solid (`bg-white/95 backdrop-blur-md`) on scroll
- [x] **2.2** `MobileMenu` — slide-out panel for mobile nav
  - Hamburger toggle
  - Animated open/close (Framer Motion, 350ms tween)
  - All nav links + CTA at bottom
  - Body scroll lock, Escape to close
- [x] **2.3** `Footer` — multi-column dark footer with:
  - Brand column with description
  - Quick links column (chevron hover)
  - Contact info column (phone tel:, email mailto:, address)
  - Copyright bar
- [x] **2.4** Root `layout.tsx` — integrate Header, Footer, StructuredData, fonts, metadata
- [x] **2.5** Verify: Navigation works, mobile menu toggles, layout is responsive

---

## 🟢 Phase 3 — Hero Section

> **Goal:** Compelling above-the-fold section that captures attention and drives action.

- [x] **3.1** Full-bleed hero with background image (exterior building)
- [x] **3.2** Dark gradient overlay for text readability
- [x] **3.3** Headline — "Comfort, Redefined" in Playfair Display (4xl→7xl)
- [x] **3.4** Subheadline — supporting copy about cozy interiors, spacious rooms, fresh mountain air
- [x] **3.5** Primary CTA — "Book Your Stay" (gold button, scrolls to #contact)
- [x] **3.6** Secondary CTA — "Explore Rooms" (outline button, scrolls to #rooms)
- [x] **3.7** Animated scroll chevron at bottom (infinite bounce)
- [x] **3.8** Framer Motion entrance animation (staggered: eyebrow→headline→subhead→CTAs→chevron)
- [x] **3.9** Verify: Hero looks great at all breakpoints, text is readable, CTAs are prominent

---

## 🔵 Phase 4 — Rooms Showcase

> **Goal:** Display room types clearly with imagery, descriptions, and pricing to drive bookings.

- [x] **4.1** Populate `src/data/rooms.ts` with 4 room types (Budget ₱500, Standard ₱800, Family ₱1,200, Barkada ₱1,500)
- [x] **4.2** `Rooms` section — section heading + 3-column card grid
- [x] **4.3** Room cards — clickable, open detail modal with image gallery (3 photos each), amenities checklist
- [x] **4.4** Staggered scroll reveal animation for room cards
- [x] **4.5** Room detail modal with gallery arrows, counter, amenities, and "Book This Room" CTA
- [x] **4.6** Verify: Cards responsive, images load, pricing is correct

---

## 🟣 Phase 5 — Amenities & Features

> **Goal:** Highlight what makes the stay-in house special — facilities, services, and unique selling points.

- [x] **5.1** Populate `src/data/amenities.ts` — 18 amenities across 4 categories
- [x] **5.2** `Amenities` section — icon grid with Lucide icons, color-coded by category
- [x] **5.3** Categories: Room Comforts (teal), Outdoor & Nature (emerald), Guest Services (purple), Kitchen & Dining (amber)
- [x] **5.4** Each amenity: Lucide icon, title, description
- [x] **5.5** Framer Motion: icon cards fade + scale in on scroll, group hover fills icon
- [x] **5.6** Verify: All icons render, grid adapts, categories are clear

---

## ⚪ Phase 6 — Gallery, About & Testimonials

> **Goal:** Build trust and desire through photos, story, and social proof.

- [x] **6.1** `Gallery` section — 8 photos, masonry grid, clickable lightbox with arrows and dots
- [x] **6.2** `About` section — warm message from Remejie, stat cards, dark section
- [x] **6.3** `Testimonials` section — 5 reviews, interactive carousel, auto-advance with pause on hover
- [x] **6.4** Framer Motion animations for all sections
- [x] **6.5** Verify: Gallery lightbox works, testimonials carousel is smooth, about section is personable

---

## 🔴 Phase 7 — Contact & Booking

> **Goal:** Make it dead simple for guests to reach out or book.

- [x] **7.1** `Contact` section with:
  - Contact form (name, email, message)
  - Client-side Web3Forms submission (bypasses Cloudflare)
  - 60-second cooldown to prevent spam
- [x] **7.2** Contact info display — clickable phone (tel: link), clickable email (mailto:), icon cards
- [x] **7.3** `BookingCTA` — collapsible floating bottom bar with phone + "Book Now", hide/show tab
- [x] **7.4** Address placeholder ready (BUSINESS.address)
- [x] **7.5** Verify: Form submits successfully, phone/email links function on mobile, rate limiting works

---

## 🟤 Phase 8 — SEO, Performance & Polish

> **Goal:** Production-ready. Excellent Lighthouse scores, proper metadata, fast loads.

- [x] **8.1** Metadata: Full title, description, keywords, openGraph, twitter, robots
- [x] **8.2** Structured data: JSON-LD LodgingBusiness schema with amenities, price range, hours
- [x] **8.3** `sitemap.xml` — static XML in public/
- [x] **8.4** `robots.txt` — allow all, point to sitemap
- [x] **8.5** `not-found.tsx` — custom 404 "Lost in the mountains?" with home link
- [x] **8.6** `loading.tsx` — animated pulse skeleton
- [x] **8.7** Image audit: All images have descriptive alt text, rooms use next/image, gallery uses lazy loading
- [x] **8.8** Performance: Font display:swap, GPU-only animations, prefers-reduced-motion respected
- [x] **8.9** Semantic HTML, standard CSS, responsive all breakpoints
- [x] **8.10** Final build: ✅ Zero TypeScript errors, ✅ Zero ESLint warnings, ✅ Clean Turbopack build

---

## 🟢 Phase 9 — Deployment

> **Goal:** Live on Vercel, custom domain ready.

- [ ] **9.1** Push code to GitHub repository
- [ ] **9.2** Connect repo to Vercel, deploy
- [ ] **9.3** Configure custom domain (if owner has one)
- [ ] **9.4** Test production build — all links, forms, images
- [ ] **9.5** Submit to Google Search Console (optional)
- [ ] **9.6** Handoff: Share admin notes with owner (how to update content, contact info, etc.)

---

## Progress Tracker

| Phase | Status | Completed |
|-------|--------|-----------|
| Phase 0 — Scaffolding | ✅ Done | 2026-07-31 |
| Phase 1 — Design System | ✅ Done | 2026-07-31 |
| Phase 2 — Layout Shell | ✅ Done | 2026-07-31 |
| Phase 3 — Hero Section | ✅ Done | 2026-07-31 |
| Phase 4 — Rooms Showcase | ✅ Done | 2026-07-31 |
| Phase 5 — Amenities | ✅ Done | 2026-07-31 |
| Phase 6 — Gallery & About | ✅ Done | 2026-07-31 |
| Phase 7 — Contact & Booking | ✅ Done | 2026-07-31 |
| Phase 8 — SEO & Polish | ✅ Done | 2026-07-31 |
| Phase 9 — Deployment | ⬜ Pending | — |

---

> **Reminder:** Before starting ANY phase, refer to `CLAUDE.md` for the "Ask First, Implement Second" rule. Confirm design choices, copy, and content with the owner before writing code.
