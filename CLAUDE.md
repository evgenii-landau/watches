# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server at http://localhost:3000
npm run build     # production build
npm test          # run all Jest tests
npx jest __tests__/ComponentName.test.tsx --no-coverage  # run a single test file
npx tsc --noEmit  # type check without emitting
npx eslint .      # lint (ESLint 9 flat config — no --ext flag needed)
```

## Stack

- **Next.js 16** (App Router, React 19)
- **Tailwind CSS v4** — configured entirely via `app/globals.css`, no `tailwind.config.ts`
- **Jest 30** + **React Testing Library 16** — tests live in `__tests__/`
- **TypeScript 5**

## Architecture

Single-page marketing site for luxury watch brand "Aureline". One route (`app/page.tsx`) assembles six section components in order: `TopNav → HeroSection → LegacySection → CollectionsSection → FeaturedProducts → Footer`.

Static product and collection data lives in `lib/data.ts` and is typed with `Product` and `Collection` interfaces. Components that render lists (`CollectionsSection`, `FeaturedProducts`) import directly from there.

## Tailwind v4 Token System

**All design tokens are in `app/globals.css`** — not in a config file. The file has three sections:

1. `@theme {}` — CSS custom properties for colors (`--color-*`), spacing (`--spacing-*`), font families (`--font-*`), and border radii (`--radius-*`). These generate standard Tailwind utilities automatically (e.g. `bg-primary`, `gap-gutter`, `font-display-lg`).

2. `@layer utilities {}` — typography scale classes (`text-display-lg`, `text-label-caps`, etc.) and `.max-w-container-max`. These are composite utilities baking in font-size, line-height, letter-spacing, and font-weight together — equivalent to Tailwind v3's `fontSize` tuple config.

3. `@layer components {}` — `.glass-nav` (frosted nav blur), `.ghost-border` (gold 20% opacity border), `.gold-glow` (gold ambient box-shadow).

When adding new tokens, add them to the `@theme {}` block. When adding new reusable multi-property classes, use `@layer components {}`.

## Fonts

Loaded via `<link>` tags in `app/layout.tsx` (not `next/font`) because Material Symbols Outlined is not available through `next/font/google`. Three fonts: **Playfair Display** (headings), **Inter** (body/UI), **Material Symbols Outlined** (icons). Icons are used as `<span className="material-symbols-outlined">icon_name</span>`.

## Key Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `primary` | `#f2ca50` | Gold accents, prices, active states |
| `primary-container` | `#d4af37` | Primary CTA buttons |
| `background` / `surface` | `#121414` | Page background |
| `surface-container-lowest` | `#0c0f0f` | Darkest product card backgrounds |
| `outline-variant` | `#4d4635` | Subtle borders |
| `section-padding` | `120px` | Vertical section spacing |
| `margin-desktop` / `margin-mobile` | `80px` / `20px` | Horizontal page margins |
