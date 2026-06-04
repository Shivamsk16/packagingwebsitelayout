# LuxePak — Premium Packaging Website

A premium custom packaging manufacturer website inspired by Bocpak, built with Next.js App Router, Tailwind CSS v4, Framer Motion, GSAP, Lenis, and Swiper.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
├── app/              # Layout, homepage, SEO routes
├── components/       # UI, layout, animations, providers
├── sections/         # Homepage sections (ordered per spec)
├── animations/       # Framer Motion variants & easing
├── hooks/            # Lenis, magnetic interactions
├── lib/              # Utils, design tokens, static data
├── cms/              # CMS schema stubs (Phase 4)
└── types/
```

## Homepage order

Announcement → Header → Hero → Trust → Products → Configurator → Why Choose Us → Industries → Case Studies → Process → Testimonials → FAQ → Quote Funnel → Contact → Footer

## Phases completed

- **Phase 1:** Design system (colors, typography, spacing, shadows, theme)
- **Phase 2:** Core layout (announcement bar, floating header, mega menu, footer, sticky mobile CTA, Lenis + theme providers)
- **Phase 3:** All homepage sections with GSAP/Framer Motion animations
- **Phase 4–6 (partial):** CMS schemas, multi-step quote form (Zod + RHF), robots/sitemap, JSON-LD

## Next steps

- Wire Sanity or Strapi to `src/cms/schemas.ts`
- Add product detail pages (`/products/[slug]`)
- Connect quote/contact forms to API or email service
- Replace Unsplash placeholders with brand photography

## Scripts

| Command        | Description          |
|----------------|----------------------|
| `npm run dev`  | Development server   |
| `npm run build`| Production build     |
| `npm run lint` | ESLint               |
