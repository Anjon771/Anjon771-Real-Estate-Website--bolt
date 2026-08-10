# Maison Noir — Luxury Real Estate Website

A premium, modern, luxury real estate landing page built with React, TypeScript, Vite, and Tailwind CSS. Designed to feel like an award-winning luxury agency website — clean light theme, deep navy and gold accents, editorial typography, and smooth premium animations throughout.

## Tech Stack

- **React 18** + **TypeScript** — UI framework with type safety
- **Vite 5** — fast dev server and build tooling
- **Tailwind CSS 3** — utility-first styling with a custom design system
- **Framer Motion** — animation primitives (installed; CSS-based reveal animations used for scroll effects)
- **Lucide React** — modern icon set
- **Pexels** — royalty-free premium placeholder imagery (loaded via URL, no local image assets required)

## Design System

- **Colors:** Deep Navy `#0F2D52` (primary), Gold `#C9A45C` (accent), Off-white/Cream/Light Gray neutrals
- **Typography:** Cormorant Garamond (display/headings) + Plus Jakarta Sans (body)
- **Spacing:** 8px grid system
- **Shadows:** Soft, lift, and glow variants for premium depth
- **Radius:** Rounded corners from `xl` to `4xl`

## Sections

1. **Navbar** — sticky, transparent-to-glass on scroll, mobile drawer
2. **Hero** — full-bleed parallax background, headline, CTAs, floating glass search filter card
3. **Featured Properties** — luxury cards with image zoom, lift, favorite, quick-view modal
4. **Why Choose Us** — six icon-based premium feature cards
5. **Categories** — image grid with hover zoom (Villas, Apartments, Commercial, etc.)
6. **About** — split layout with floating achievement card + animated counters
7. **Agents** — portrait team cards with social icons and contact
8. **Latest Listings** — filter tabs (All / Villas / Penthouses / Apartments) + cards
9. **Testimonials** — luxury carousel with dot navigation
10. **Statistics** — animated count-up counters
11. **Mortgage Calculator** — interactive monthly payment estimator
12. **Blog** — real estate insights article cards
13. **FAQ** — animated accordion
14. **CTA Banner** — full-width luxury banner with dual CTAs
15. **Contact** — form + office info + map placeholder
16. **Footer** — brand, links, services, newsletter, socials, legal

## Animations & Interactions

- Smooth scrolling
- Scroll-reveal fade-up animations (IntersectionObserver)
- Parallax hero image
- Property image zoom on hover
- Card lift on hover
- Animated counters (requestAnimationFrame easing)
- Sticky transparent navbar with glass transition
- Animated filter tabs
- Card stagger animation
- Ripple click effect on buttons
- Scroll progress bar + scroll-to-top button
- Testimonial carousel
- Animated accordion
- Floating cards

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The dev server starts at `http://localhost:5173`.

### Production Build

```bash
npm run build
```

Outputs to `dist/`. Preview the production build:

```bash
npm run preview
```

### Type Checking

```bash
npm run typecheck
```

### Lint

```bash
npm run lint
```

## Project Structure

```
project/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── eslint.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── data.ts            # all content data (properties, agents, testimonials, etc.)
    ├── hooks.ts           # useInView, useCountUp, useScrollProgress
    ├── index.css          # global styles + design tokens
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── FeaturedProperties.tsx
        ├── PropertyCard.tsx
        ├── WhyChooseUs.tsx
        ├── Categories.tsx
        ├── About.tsx
        ├── Agents.tsx
        ├── LatestListings.tsx
        ├── Testimonials.tsx
        ├── Statistics.tsx
        ├── MortgageCalculator.tsx
        ├── Blog.tsx
        ├── Faq.tsx
        ├── CtaBanner.tsx
        ├── Contact.tsx
        ├── Footer.tsx
        ├── ScrollTop.tsx
        └── ui/
            ├── Button.tsx
            ├── Badge.tsx
            ├── Modal.tsx
            ├── Reveal.tsx
            ├── Primitives.tsx   # Tabs, Accordion, Select, Input
            └── index.ts         # barrel exports
```

## Customization

- **Content:** Edit `src/data.ts` to change properties, agents, testimonials, blog posts, categories, FAQs, and stats.
- **Colors:** Edit the `navy` and `gold` ramps in `tailwind.config.js`.
- **Fonts:** Swap the Google Fonts `@import` in `src/index.css` and update `fontFamily` in `tailwind.config.js`.
- **Images:** All images are loaded from Pexels URLs. Replace the URLs in `src/data.ts` and `src/components/Hero.tsx` to use your own.

## Accessibility

- Semantic HTML structure (header, main, section, footer, article, nav)
- ARIA labels on interactive elements (buttons, modals, accordion)
- Keyboard support (Escape to close modal, focusable controls)
- WCAG-friendly color contrast on text

## SEO

- Semantic heading hierarchy (h1 → h2 → h3)
- Meta description, keywords, and Open Graph tags in `index.html`
- Descriptive alt text on all images
- Clean URL structure with section anchors

## License

This project uses royalty-free images from Pexels. All code is provided as-is for your use.
