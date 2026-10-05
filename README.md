# Azia Digital Solutions - Website

Premium, animated, SEO-first marketing site. Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lenis.

## Getting started

```bash
pnpm install
cp .env.example .env.local
pnpm dev            # http://localhost:3000
```

| Script              | Purpose                              |
| ------------------- | ------------------------------------ |
| `pnpm dev`          | Dev server (Turbopack)               |
| `pnpm build`        | Production build                     |
| `pnpm typecheck`    | TypeScript check                     |
| `pnpm lint`         | ESLint                               |
| `pnpm format`       | Prettier (with Tailwind class sorting) |
| `pnpm analyze`      | Bundle analyzer                      |

## Structure

```
src/
  app/                 Routes. (marketing)/ = public pages sharing header/footer
  components/
    ui/                Design-system primitives (Button, Container, Eyebrow…)
    motion/            Reusable animation (Reveal, Marquee…)
    providers/         Global client providers (smooth scroll, reduced motion)
    layout/            Header, footer, mega menu        (next feature)
    sections/          Page sections, grouped per page   (home/, about/…)
  config/              Site + navigation config
  data/                Typed content (service portfolio drives menu, pages, sitemap)
  lib/                 Utilities and shared motion presets
public/brand/          Logo assets
```

## Conventions

- **Design tokens** live in `src/app/globals.css` (`@theme`). Use semantic classes (`bg-bg`, `text-fg-muted`, `border-border`, `text-gradient-brand`) - never hard-coded hex values. Dark is the default; a light theme is pre-wired via `[data-theme="light"]`.
- **Animation**: use `Reveal` / `RevealGroup` and presets from `src/lib/motion.ts`. Reduced-motion is honoured globally. Prefer CSS animation for anything continuous.
- **Content**: add services in `src/data/services.ts` - menu, hub, sitemap and service pages derive from it.
- **Server Components by default**; add `"use client"` only for interactivity.

## Placeholder imagery

Images in `public/placeholders/` are free-to-use stock from [Unsplash](https://unsplash.com/license) and are meant to be replaced with final client or commissioned assets. Replace the file (keep the name) or change the path in the matching data file (for example `src/data/journey.ts`).

## Design assets

`design-assets/` holds source logo files (not served by the site). Production images live in `public/`. Template-derived art is in `public/template/`.
