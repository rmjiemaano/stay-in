# skills.md — Development Best Practices & Workflows

This document defines the coding standards, patterns, and step-by-step workflows for the Stay-In project. Every contributor should follow these conventions.

---

## 1. Next.js App Router Best Practices

### 1.1 Component Architecture

```
✅ DO: Prefer Server Components by default.
         Only add "use client" when the component needs:
         - useState / useReducer
         - useEffect / useLayoutEffect
         - Event handlers (onClick, onSubmit, etc.)
         - Browser APIs (localStorage, window, etc.)
         - Framer Motion (motion.*, AnimatePresence)

❌ DON'T: Add "use client" to a component "just in case."
          Keep the server/client boundary as low in the tree as possible.
```

### 1.2 Data Flow

- **Static content** (room descriptions, amenity lists, testimonials): Store in `src/data/*.ts` files and import directly in Server Components.
- **Dynamic content** (booking availability, contact form submissions): Use API routes in `src/app/api/` with proper validation (`zod` recommended).
- **Contact info:** Import from `src/lib/constants.ts` — never hardcode phone/email/name in components.

### 1.3 Metadata & SEO

```typescript
// ✅ Pattern: Export metadata from page/layout
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stay-In — Your Mountain Escape | Remejie Maano",
  description: "Premium stay-in house offering comfort, tranquility, and unforgettable experiences. Book your stay today.",
  openGraph: {
    title: "Stay-In — Your Mountain Escape",
    description: "...",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};
```

### 1.4 Image Optimization

```typescript
// ✅ Use next/image for all images
import Image from "next/image";

<Image
  src="/rooms/deluxe-suite.jpg"
  alt="Spacious Deluxe Suite with king bed and mountain view"
  width={800}
  height={600}
  placeholder="blur"
  blurDataURL="/rooms/deluxe-suite-blur.jpg"
  priority={isAboveFold} // only for hero/LCP images
/>
```

### 1.5 Font Loading

```typescript
// ✅ Pattern: Load fonts in root layout with next/font/google
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});
```

---

## 2. Tailwind CSS Styling Rules

### 2.1 Class Organization

Order classes by category for consistency:

```
layout (container, grid, flex) → sizing (w-, h-) → spacing (p-, m-, gap-) →
typography (text-, font-) → colors (bg-, text-, border-) → effects (shadow-, rounded-) →
states (hover:, focus:, group-hover:)
```

### 2.2 Custom Theme Tokens

Extend `tailwind.config.ts` with project-specific tokens rather than using arbitrary values:

```typescript
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        brand: {
          primary: { DEFAULT: "#0f766e", light: "#14b8a6", dark: "#115e59" },
          accent: { DEFAULT: "#f59e0b", light: "#fbbf24", dark: "#b45309" },
        },
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
};
```

### 2.3 Responsive Design

- **Mobile-first:** Start with base styles, layer up with `md:` and `lg:`.
- **Breakpoints:** `sm: 640px` / `md: 768px` / `lg: 1024px` / `xl: 1280px`
- **Test at 375px, 768px, 1024px, and 1440px.**

### 2.4 The `cn()` Helper

Always use the `cn()` utility (from `clsx` + `tailwind-merge`) for conditional classes:

```typescript
// src/lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

---

## 3. Framer Motion Animation Patterns

### 3.1 Scroll-Triggered Reveals

```typescript
"use client";
import { motion } from "framer-motion";

export function FadeInSection({ children, delay = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
```

### 3.2 Staggered Children

```typescript
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// Usage:
<motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
  {cards.map((card) => (
    <motion.div key={card.id} variants={item}>{/* card content */}</motion.div>
  ))}
</motion.div>
```

### 3.3 Animation Rules

- ✅ **DO:** Use `opacity`, `y`, `scale` — these are GPU-accelerated.
- ✅ **DO:** Set `viewport={{ once: true }}` on scroll-triggered animations.
- ✅ **DO:** Respect `prefers-reduced-motion` via `useReducedMotion()`.
- ✅ **DO:** Keep durations between 0.3s–0.8s for UI elements.
- ❌ **DON'T:** Animate `width`, `height`, `top`, `left` — they trigger layout recalculations.
- ❌ **DON'T:** Use spring animations on scroll reveals — they feel laggy.
- ❌ **DON'T:** Over-animate. Every motion should serve a purpose.

### 3.4 Page Transitions

Use `AnimatePresence` wrapping the page content in `layout.tsx` for route-change transitions.

---

## 4. Component Structure Template

```typescript
// ✅ Standard component template
import { cn } from "@/lib/utils";

// 1. Type definition
type ButtonProps = {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
} & React.ComponentPropsWithoutRef<"button">;

// 2. Variant maps (co-located, not in a separate file)
const variantStyles: Record<string, string> = {
  primary: "bg-brand-primary text-white hover:bg-brand-primary-dark",
  secondary: "bg-brand-accent text-stone-900 hover:bg-brand-accent-light",
  outline: "border-2 border-brand-primary text-brand-primary hover:bg-brand-primary/10",
};

const sizeStyles: Record<string, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

// 3. Component (named export)
export function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-lg font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/50",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
```

---

## 5. "Ask First, Implement Second" Workflow

This is the **mandatory** process for any significant work on this project.

### Step-by-Step Flow

```
┌─────────────────────────────────────────────┐
│  1. RECEIVE TASK                            │
│     Understand the user's request.          │
├─────────────────────────────────────────────┤
│  2. ASSESS SCOPE                            │
│     Is this a trivial fix/lint/typo?        │
│     ├─ YES → Fix it directly (skip to 5).   │
│     └─ NO  → Continue to step 3.            │
├─────────────────────────────────────────────┤
│  3. IDENTIFY UNKNOWNS                       │
│     What design choices, copy, layout,      │
│     or content decisions need clarity?      │
├─────────────────────────────────────────────┤
│  4. ASK CLARIFYING QUESTIONS                │
│     Present options or ask open questions.  │
│     WAIT for the user's explicit reply.     │
├─────────────────────────────────────────────┤
│  5. IMPLEMENT                              │
│     Write code based on confirmed answers.  │
│     Follow all patterns in this document.   │
├─────────────────────────────────────────────┤
│  6. VERIFY                                  │
│     Lint passes, types check, build works.  │
└─────────────────────────────────────────────┘
```

### Examples of "Good" Clarifying Questions

- *"For the hero section, should the headline emphasize luxury/comfort or adventure/nature? Any preference on a specific tagline?"*
- *"How many room types are we featuring? Do you have the room names, descriptions, and pricing ready, or should I use placeholder content?"*
- *"For the color scheme, I'm leaning toward a deep teal + warm gold palette to evoke a premium resort feel. Does that direction work, or do you have other preferences?"*
- *"Should the booking CTA link to a third-party booking platform, open a contact form, or dial the phone number?"*
- *"How intense should the animations be — subtle fades, or more expressive motion with parallax and scrolling effects?"*

### Examples of "Bad" (Skip-Worthy) Questions

- *"Should I use TypeScript?"* → Already defined in tech stack.
- *"Can I use Tailwind for styling?"* → Already defined in tech stack.
- *"What routing should I use?"* → Already defined: App Router.

---

## 6. Code Quality Checklist (Per-Component)

Before marking any component as "done," verify:

- [ ] TypeScript types defined (no `any` without good reason)
- [ ] All images have descriptive `alt` text
- [ ] Responsive at mobile, tablet, and desktop
- [ ] Framer Motion animations respect `prefers-reduced-motion`
- [ ] No hardcoded contact info (import from `constants.ts`)
- [ ] Semantic HTML elements used (`<section>`, `<nav>`, `<h2>`, etc.)
- [ ] Component is in the correct directory (`layout/`, `sections/`, or `ui/`)
- [ ] Named export used (not anonymous default export)
- [ ] No console.log left behind
