# Aureline Watches — Next.js Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the Aureline Watches luxury watch brand HTML mockup (`.md` file) into a production Next.js 14 App Router site with componentized React/TypeScript and a ported Tailwind CSS token system.

**Architecture:** Single-page marketing site. Six section components (TopNav, Hero, Legacy, Collections, FeaturedProducts, Footer) assembled in `app/page.tsx`. Product and collection data extracted to `lib/data.ts`. The full Material Design–based Tailwind token system (colors, spacing, typography) is ported to `tailwind.config.ts`. Custom CSS classes (`glass-nav`, `ghost-border`, `gold-glow`) live in `globals.css`. Material Symbols icons loaded via Google Fonts link in the root layout.

**Tech Stack:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS 3, Google Fonts (Playfair Display + Inter), Material Symbols Outlined (Google Fonts CDN), Jest + React Testing Library

---

## File Map

| File                                      | Responsibility                                                              |
| ----------------------------------------- | --------------------------------------------------------------------------- |
| `app/layout.tsx`                        | Root layout, HTML shell, Google Fonts, metadata                             |
| `app/page.tsx`                          | Page assembly — composes all section components                            |
| `app/globals.css`                       | Tailwind base directives +`.glass-nav`, `.ghost-border`, `.gold-glow` |
| `tailwind.config.ts`                    | Full token system: colors, spacing, typography, borderRadius                |
| `next.config.ts`                        | Minimal Next.js config                                                      |
| `lib/data.ts`                           | Static product and collection data arrays                                   |
| `components/TopNav.tsx`                 | Fixed glass nav: logo, links, icon buttons, mobile menu button              |
| `components/HeroSection.tsx`            | Full-height hero: background image, overlay gradient, headline, CTA         |
| `components/LegacySection.tsx`          | 2-column heritage section: image + text                                     |
| `components/CollectionsSection.tsx`     | 12-col bento grid: Men, Women, Limited Edition                              |
| `components/FeaturedProducts.tsx`       | 4-col product grid with Add to Cart buttons                                 |
| `components/Footer.tsx`                 | Footer with logo, copyright, nav links                                      |
| `jest.config.ts`                        | Jest config using next/jest transformer                                     |
| `jest.setup.ts`                         | Jest setup: import @testing-library/jest-dom                                |
| `__tests__/TopNav.test.tsx`             | Render test for TopNav                                                      |
| `__tests__/HeroSection.test.tsx`        | Render test for HeroSection                                                 |
| `__tests__/LegacySection.test.tsx`      | Render test for LegacySection                                               |
| `__tests__/CollectionsSection.test.tsx` | Render test for CollectionsSection                                          |
| `__tests__/FeaturedProducts.test.tsx`   | Render test for FeaturedProducts                                            |
| `__tests__/Footer.test.tsx`             | Render test for Footer                                                      |

---

## Task 1: Initialize Next.js Project

**Files:**

- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `app/` (scaffold)
- Create: `jest.config.ts`
- Create: `jest.setup.ts`

- [X] **Step 1: Scaffold the Next.js app**

```bash
cd /Users/jack/Desktop/FREELANCE/PROJECTS/PORTFOLIO/watches
npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*" --yes
```

Expected: Scaffold completes. Files created: `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `tailwind.config.ts`, `next.config.ts`, `package.json`, `tsconfig.json`.

- [X] **Step 2: Install testing dependencies**

```bash
npm install -D jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @types/jest
```

Expected: Packages added to `devDependencies`.

- [X] **Step 3: Create `jest.config.ts`**

```typescript
import type { Config } from 'jest'
import nextJest from 'next/jest.js'

const createJestConfig = nextJest({ dir: './' })

const config: Config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  setupFilesAfterFramework: ['<rootDir>/jest.setup.ts'],
}

export default createJestConfig(config)
```

- [X] **Step 4: Create `jest.setup.ts`**

```typescript
import '@testing-library/jest-dom'
```

- [X] **Step 5: Add test script to `package.json`**

In `package.json`, under `"scripts"`, add:

```json
"test": "jest"
```

- [X] **Step 6: Create `__tests__/` directory**

```bash
mkdir -p __tests__
```

- [X] **Step 7: Commit**

```bash
git init
git add package.json package-lock.json tsconfig.json next.config.ts jest.config.ts jest.setup.ts
git commit -m "chore: initialize Next.js 14 project with TypeScript, Tailwind, Jest"
```

---

## Task 2: Configure Tailwind Token System

**Files:**

- Modify: `tailwind.config.ts`

- [X] **Step 1: Replace `tailwind.config.ts` with the full token system**

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'secondary-container': '#4a4949',
        'primary-container': '#d4af37',
        'on-background': '#e2e2e2',
        'surface-container-lowest': '#0c0f0f',
        'inverse-primary': '#735c00',
        'on-secondary-fixed': '#1c1b1b',
        'outline-variant': '#4d4635',
        'on-secondary-container': '#bab8b7',
        'primary': '#f2ca50',
        'on-primary-fixed': '#241a00',
        'on-tertiary-fixed': '#1c1b1b',
        'background': '#121414',
        'error': '#ffb4ab',
        'on-primary-container': '#554300',
        'surface-variant': '#333535',
        'tertiary-container': '#b5b2b2',
        'surface-container': '#1e2020',
        'tertiary-fixed-dim': '#c9c6c5',
        'on-primary-fixed-variant': '#574500',
        'on-surface-variant': '#d0c5af',
        'surface-tint': '#e9c349',
        'outline': '#99907c',
        'primary-fixed-dim': '#e9c349',
        'surface-container-high': '#282a2b',
        'inverse-on-surface': '#2f3131',
        'on-secondary': '#313030',
        'on-tertiary-fixed-variant': '#474646',
        'on-surface': '#e2e2e2',
        'secondary-fixed-dim': '#c8c6c5',
        'surface': '#121414',
        'tertiary': '#d1cecd',
        'surface-container-highest': '#333535',
        'surface-container-low': '#1a1c1c',
        'inverse-surface': '#e2e2e2',
        'on-secondary-fixed-variant': '#474646',
        'surface-bright': '#37393a',
        'secondary': '#c8c6c5',
        'on-primary': '#3c2f00',
        'on-tertiary-container': '#464545',
        'secondary-fixed': '#e5e2e1',
        'tertiary-fixed': '#e5e2e1',
        'on-tertiary': '#313030',
        'on-error-container': '#ffdad6',
        'primary-fixed': '#ffe088',
        'surface-dim': '#121414',
        'on-error': '#690005',
        'error-container': '#93000a',
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px',
      },
      spacing: {
        gutter: '24px',
        'section-padding': '120px',
        'margin-desktop': '80px',
        'margin-mobile': '20px',
        base: '8px',
      },
      maxWidth: {
        'container-max': '1440px',
      },
      fontFamily: {
        'display-lg-mobile': ['Playfair Display', 'serif'],
        'label-caps': ['Inter', 'sans-serif'],
        'display-lg': ['Playfair Display', 'serif'],
        'headline-md': ['Playfair Display', 'serif'],
        'headline-sm': ['Playfair Display', 'serif'],
        'body-lg': ['Inter', 'sans-serif'],
        'body-md': ['Inter', 'sans-serif'],
      },
      fontSize: {
        'display-lg-mobile': ['40px', { lineHeight: '48px', letterSpacing: '-0.01em', fontWeight: '400' }],
        'label-caps': ['12px', { lineHeight: '16px', letterSpacing: '0.15em', fontWeight: '600' }],
        'display-lg': ['64px', { lineHeight: '72px', letterSpacing: '-0.02em', fontWeight: '400' }],
        'headline-md': ['32px', { lineHeight: '40px', fontWeight: '400' }],
        'headline-sm': ['24px', { lineHeight: '32px', fontWeight: '500' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '0.01em', fontWeight: '300' }],
        'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }],
      },
    },
  },
  plugins: [],
}

export default config
```

- [X] **Step 2: Verify Tailwind processes without errors**

```bash
npx tailwindcss --input app/globals.css --output /tmp/tailwind-check.css --dry-run 2>&1 | head -20
```

Expected: No errors.

- [X] **Step 3: Commit**

```bash
git add tailwind.config.ts
git commit -m "feat: port full Aureline Material Design token system to Tailwind config"
```

---

## Task 3: Global CSS and Fonts

**Files:**

- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

- [X] **Step 1: Replace `app/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

.glass-nav {
  background-color: rgba(8, 8, 8, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

.ghost-border {
  border: 1px solid rgba(212, 175, 55, 0.2);
}

.gold-glow {
  box-shadow: 0 0 20px rgba(212, 175, 55, 0.1);
}
```

- [X] **Step 2: Replace `app/layout.tsx`**

```tsx
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aureline Watches | Timeless Precision',
  description: 'The Art of Swiss Watchmaking. Experience uncompromised quality and midnight luxury in every detail.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Playfair+Display:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  )
}
```

- [X] **Step 3: Commit**

```bash
git add app/globals.css app/layout.tsx
git commit -m "feat: configure global CSS custom classes and layout with Google Fonts"
```

---

## Task 4: Data Layer

**Files:**

- Create: `lib/data.ts`

- [X] **Step 1: Write the failing test**

Create `__tests__/data.test.ts`:

```typescript
import { products, collections } from '@/lib/data'

describe('products data', () => {
  it('exports 4 products with required fields', () => {
    expect(products).toHaveLength(4)
    products.forEach(p => {
      expect(p).toHaveProperty('id')
      expect(p).toHaveProperty('name')
      expect(p).toHaveProperty('price')
      expect(p).toHaveProperty('image')
      expect(p).toHaveProperty('badge')
    })
  })
})

describe('collections data', () => {
  it('exports 3 collections with required fields', () => {
    expect(collections).toHaveLength(3)
    collections.forEach(c => {
      expect(c).toHaveProperty('id')
      expect(c).toHaveProperty('name')
      expect(c).toHaveProperty('image')
    })
  })
})
```

- [X] **Step 2: Run test to verify it fails**

```bash
npx jest __tests__/data.test.ts --no-coverage
```

Expected: FAIL — "Cannot find module '@/lib/data'"

- [X] **Step 3: Create `lib/data.ts`**

```typescript
export interface Product {
  id: string
  name: string
  price: string
  image: string
  alt: string
  badge: string | null
  badgeVariant: 'default' | 'limited' | 'new' | null
}

export interface Collection {
  id: string
  name: string
  image: string
  alt: string
  badge: string | null
  badgeVariant: 'exclusive' | null
  size: 'large' | 'small'
}

export const products: Product[] = [
  {
    id: 'obsidian-chrono',
    name: 'The Obsidian Chrono',
    price: '$4,200',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXXjnAKssttMD6HadT_tu0WmbDznR0n_hqGqxOwgmsBWsIenNLt4tuceBdVhIP0qPhlP1YyFr-6x_wd0fOZ39bR7CVSz6h1nK7toIBcb0HpgvHAmfN4KVfkxMMjwWrvo_lHZKf7zTDPkDJs7voMAr_ef3TpWLH9Gl0f4X6q0nPoy95zh74ezM79UKnsrDt8jHdWnNx6k6vnf4SIm7a81hS61eOOwa8raB6k1I9WSIfLtcWTdkwfJf4xuIXBEgafMUG96e76uhTkvU',
    alt: 'The Obsidian Chrono watch',
    badge: 'In Stock',
    badgeVariant: 'default',
  },
  {
    id: 'aureum-classic',
    name: 'The Aureum Classic',
    price: '$3,850',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBclVvndH9SoWDB0GiWcwI6UDSq1IF4fr3aOtlCVSKjkXHmHQvsAf-n7z_Nij-dMu18wdxYxp3Rv41iHnTTRMbLSclGFgpyS0BKJ1ICo5Ymgd7Sq0VKIDnE5aQJq6T1NTc4vX3igkMNPtbjaOdzjXwTOJHGH8_xPh7EzC8VAan3B04iX2_16Rw790XQdNxQD91B7x42Cjz-0uvlkWVq_I6JtLoiYXCb3uzan9tecR2Mi6hBITbMg1pAmSou3DgA7RRDUantVZ2j-xo',
    alt: 'The Aureum Classic watch',
    badge: null,
    badgeVariant: null,
  },
  {
    id: 'nocturne-diver',
    name: 'Nocturne Diver',
    price: '$5,100',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOVlHK7etTgp2a2QRF87QPc3FN3wWMfGxQKCbi3yq5MojPPGdg6N2p9QHSsJf3JRlP_Z6_94Z2nrwjSn2nK6tRKXUljmHl2TkyWqJbGeB2Ri7OI-3eK7o7K1PKl-FRfreycxl-gXGacZInExba6o1aMhKO-A0ZKObLstjL4EI2s1pOOYM2THLd1mQcgxUX3W-DX8Y8nQR8i0DQr6TLocWNv7D7N4wDy5NxaNAd8oLtI1Mz0j86iiEFvFZukt8Htirwk2tHg_s3WPc',
    alt: 'Nocturne Diver watch',
    badge: 'New',
    badgeVariant: 'new',
  },
  {
    id: 'eclipse-skeleton',
    name: 'Eclipse Skeleton',
    price: '$8,500',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAK5Jc-GvuTLMjn4Fz8A0aGqDmx0AMP6xjYpdJUvYEjv_oweGDjdL6DgQ0vltu41Yq_iRG6dNdoeWfiFQ1SHIhBf71uFSQguBQ6cJ_tf9zs4O4dpv96UBBvIKxZaOMVvE-rz1ZIZSwXcJ8VHVZt5W7Gu59HHUlZ4KQONTJThUJejR_XFbbbNEatvHF5Fqr9xSGUjNCT82XNWKWVBE8Zi2kd5nn0FgwIulONt02I2WobhEDLiCe_Hy_dlWjEBd8qkgulPbCUfrAhi6I',
    alt: 'Eclipse Skeleton watch',
    badge: 'Limited',
    badgeVariant: 'limited',
  },
]

export const collections: Collection[] = [
  {
    id: 'men',
    name: 'MEN',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjCY9Aqr_KcTXLBdJZ9XQoKyaSk5ZLFWdC7TMc02RfyyDhXVOiDwCQUzphwRyybkDmXPgnOYnb6QzQePG7vUdUtyw78MiwN4pqxiBsKIeaeeXBhnr8HH6opx42HGCLN4jc2Y1OCFRLDo5o5g-8S0jGMBgrXZzBls-qlKEUrTBUXKqndo1-0xgixxABradyPHDoIUy6s-qTPmOVpfc22-lT5HDbKhYWe_efq9lCV3Eg9IxAloc_WjMQtKhEibuxTYifMbHfd8dvLXo',
    alt: "Men's Collection",
    badge: 'Collection',
    badgeVariant: null,
    size: 'large',
  },
  {
    id: 'women',
    name: 'WOMEN',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy5ki1w-VLb530WfoIiR7nUyu4ITz-NN3s7ofRGl6-yzIjm_8ICNQqMWLxM126hPNjMfrGzdRZ_KuT6h1_NWF7Fg2i9r2b99gxIpaEnj5nQmsWROer9NN0WwhbItvLnjZ8X4Q8OFDPOa2d1_om2FE93YVr4miQ1tOeavvwaybN-DMEcFhkyOBJLXyGqW9suCuzo5BbAnOugt--hp_39npyJvNhoSkcYG9vF2RjxVjTsQI9vMBEebOt5N4EbIFnhdd2rqMSXD6ee50',
    alt: "Women's Collection",
    badge: null,
    badgeVariant: null,
    size: 'small',
  },
  {
    id: 'limited',
    name: 'LIMITED EDITION',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSnZPuNRqNZMBnI_W8WhgL7OzBlrFfbMHXIU9iRjEbVhZX4FZdzJosm6rMRL6N8HJnRUHrvspn5YGS2yA5RLj5eWUqFVu1FOnOdYEcXIXBw7715VDr9Qr_xBCePGfVHdqoU67r4QlIhq2_zOQYNOYCoTy6LC7vFiNk-WILcGKNIGH0cWtbO09EJKSl35lAMaLe9bLQ4gpvbjD7_TOBmtYFilTX4K4oaQuUq3ukYdle-WpLNwzX3ywmHGAo5DbZmqK6pa22OP5ZREg',
    alt: 'Limited Edition Collection',
    badge: 'Exclusive',
    badgeVariant: 'exclusive',
    size: 'small',
  },
]
```

- [X] **Step 4: Run test to verify it passes**

```bash
npx jest __tests__/data.test.ts --no-coverage
```

Expected: PASS

- [X] **Step 5: Commit**

```bash
git add lib/data.ts __tests__/data.test.ts
git commit -m "feat: add static product and collection data layer"
```

---

## Task 5: TopNav Component

**Files:**

- Create: `components/TopNav.tsx`
- Create: `__tests__/TopNav.test.tsx`

- [X] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react'
import TopNav from '@/components/TopNav'

describe('TopNav', () => {
  it('renders the brand name', () => {
    render(<TopNav />)
    expect(screen.getByText('AURELINE')).toBeInTheDocument()
  })

  it('renders all primary nav links', () => {
    render(<TopNav />)
    expect(screen.getByText('MEN')).toBeInTheDocument()
    expect(screen.getByText('WOMEN')).toBeInTheDocument()
    expect(screen.getByText('LIMITED EDITION')).toBeInTheDocument()
    expect(screen.getByText('ABOUT')).toBeInTheDocument()
    expect(screen.getByText('CONTACT')).toBeInTheDocument()
  })
})
```

- [X] **Step 2: Run test to verify it fails**

```bash
npx jest __tests__/TopNav.test.tsx --no-coverage
```

Expected: FAIL — "Cannot find module '@/components/TopNav'"

- [X] **Step 3: Create `components/TopNav.tsx`**

```tsx
export default function TopNav() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center px-margin-mobile md:px-margin-desktop py-6 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/20 shadow-none glass-nav">
      <div className="flex flex-1 justify-start">
        <a
          className="font-display-lg text-headline-sm tracking-widest text-primary uppercase"
          href="#"
        >
          AURELINE
        </a>
      </div>

      <div className="hidden md:flex flex-none gap-12 items-center">
        {['MEN', 'WOMEN', 'LIMITED EDITION', 'ABOUT', 'CONTACT'].map((link) => (
          <a
            key={link}
            className="font-label-caps text-label-caps tracking-[0.2em] text-on-surface hover:text-primary transition-colors duration-300"
            href="#"
          >
            {link}
          </a>
        ))}
      </div>

      <div className="flex flex-1 gap-6 items-center justify-end">
        {(['search', 'person', 'shopping_bag'] as const).map((icon) => (
          <button
            key={icon}
            className="text-on-surface hover:text-primary-container transition-all duration-500 active:scale-95"
            aria-label={icon}
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>
              {icon}
            </span>
          </button>
        ))}
        <button
          className="md:hidden text-on-surface hover:text-primary-container transition-all duration-500 active:scale-95"
          aria-label="menu"
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>
            menu
          </span>
        </button>
      </div>
    </nav>
  )
}
```

- [X] **Step 4: Run test to verify it passes**

```bash
npx jest __tests__/TopNav.test.tsx --no-coverage
```

Expected: PASS

- [X] **Step 5: Commit**

```bash
git add components/TopNav.tsx __tests__/TopNav.test.tsx
git commit -m "feat: add TopNav component with glass effect and responsive layout"
```

---

## Task 6: HeroSection Component

**Files:**

- Create: `components/HeroSection.tsx`
- Create: `__tests__/HeroSection.test.tsx`

- [X] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react'
import HeroSection from '@/components/HeroSection'

describe('HeroSection', () => {
  it('renders the hero headline', () => {
    render(<HeroSection />)
    expect(screen.getByText('Timeless Precision')).toBeInTheDocument()
  })

  it('renders the Shop Now CTA', () => {
    render(<HeroSection />)
    expect(screen.getByText('Shop Now')).toBeInTheDocument()
  })
})
```

- [X] **Step 2: Run test to verify it fails**

```bash
npx jest __tests__/HeroSection.test.tsx --no-coverage
```

Expected: FAIL — "Cannot find module '@/components/HeroSection'"

- [X] **Step 3: Create `components/HeroSection.tsx`**

```tsx
const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMgxCw8FAhKuKNV_FuotLWjHZe7y2eMS5UGWFmA0UZ79L89jx-IXNj844DHgg-RPlpzZ4FTQHRYa6Nr13iHyC8frc22Ni4Kw36Q1TtEHwTiFTBXYWhBWRolrpaw-UEbgc-0wZy--5AGlySCoq_-HxeNf51t4WsG4_BIciymFI7CrF42cJzoH9Q1jiHY3NBedVKOVLw_RHX3FOIZl19bSAGo4lCyoVkUyosXxtZ5C9cHkZmzhCs9cf-_higGj2hXpyeRbHbsFKuANI'

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center pt-[88px] overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          alt="Hero Watch"
          className="w-full h-full object-cover opacity-40"
          src={HERO_IMAGE}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex flex-col items-center">
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-6 drop-shadow-2xl">
          Timeless Precision
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">
          The Art of Swiss Watchmaking. Experience uncompromised quality and midnight luxury in every detail.
        </p>
        <a
          className="inline-flex items-center justify-center bg-primary-container text-on-primary-container px-10 py-4 font-label-caps text-label-caps uppercase tracking-widest hover:bg-primary transition-colors duration-300 gold-glow"
          href="#"
        >
          Shop Now
        </a>
      </div>
    </section>
  )
}
```

- [X] **Step 4: Run test to verify it passes**

```bash
npx jest __tests__/HeroSection.test.tsx --no-coverage
```

Expected: PASS

- [X] **Step 5: Commit**

```bash
git add components/HeroSection.tsx __tests__/HeroSection.test.tsx
git commit -m "feat: add HeroSection with fullscreen image overlay and CTA"
```

---

## Task 7: LegacySection Component

**Files:**

- Create: `components/LegacySection.tsx`
- Create: `__tests__/LegacySection.test.tsx`

- [X] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react'
import LegacySection from '@/components/LegacySection'

describe('LegacySection', () => {
  it('renders the founding year', () => {
    render(<LegacySection />)
    expect(screen.getByText('Est. 1974')).toBeInTheDocument()
  })

  it('renders the section headline', () => {
    render(<LegacySection />)
    expect(screen.getByText('The Art of Heritage')).toBeInTheDocument()
  })

  it('renders the philosophy link', () => {
    render(<LegacySection />)
    expect(screen.getByText(/Our Philosophy/i)).toBeInTheDocument()
  })
})
```

- [X] **Step 2: Run test to verify it fails**

```bash
npx jest __tests__/LegacySection.test.tsx --no-coverage
```

Expected: FAIL — "Cannot find module '@/components/LegacySection'"

- [X] **Step 3: Create `components/LegacySection.tsx`**

```tsx
const WORKSHOP_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMgxCw8FAhKuKNV_FuotLWjHZe7y2eMS5UGWFmA0UZ79L89jx-IXNj844DHgg-RPlpzZ4FTQHRYa6Nr13iHyC8frc22Ni4Kw36Q1TtEHwTiFTBXYWhBWRolrpaw-UEbgc-0wZy--5AGlySCoq_-HxeNf51t4WsG4_BIciymFI7CrF42cJzoH9Q1jiHY3NBedVKOVLw_RHX3FOIZl19bSAGo4lCyoVkUyosXxtZ5C9cHkZmzhCs9cf-_higGj2hXpyeRbHbsFKuANI'

export default function LegacySection() {
  return (
    <section className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto bg-background overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative group">
          <div className="absolute -inset-2 bg-primary/10 blur-xl opacity-50 group-hover:opacity-75 transition duration-1000" />
          <div className="relative aspect-square overflow-hidden ghost-border">
            <img
              alt="Watchmaker's Workshop"
              className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 transition-all duration-700"
              src={WORKSHOP_IMAGE}
            />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <span className="font-label-caps text-label-caps text-primary uppercase tracking-[0.3em] mb-4 inline-block">
              Est. 1974
            </span>
            <h2 className="font-display-lg text-display-lg-mobile md:text-headline-md text-on-surface mb-6">
              The Art of Heritage
            </h2>
          </div>

          <div className="space-y-4">
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              For over half a century, Aureline has stood at the intersection of precision and artistry. Since our founding in 1974, we have dedicated ourselves to the mastery of horology, crafting timepieces that transcend mere function.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant/80">
              Every component of an Aureline watch is a testament to our commitment to midnight luxury. We believe that true precision is found in the smallest details, forged by steady hands and a legacy of Swiss excellence that continues to define the modern standard of high-end watchmaking.
            </p>
          </div>

          <div className="mt-4">
            <a
              className="inline-flex items-center gap-4 text-label-caps text-label-caps text-primary uppercase tracking-widest hover:translate-x-2 transition-transform duration-300"
              href="#"
            >
              Our Philosophy{' '}
              <span className="material-symbols-outlined text-sm">trending_flat</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [X] **Step 4: Run test to verify it passes**

```bash
npx jest __tests__/LegacySection.test.tsx --no-coverage
```

Expected: PASS

- [X] **Step 5: Commit**

```bash
git add components/LegacySection.tsx __tests__/LegacySection.test.tsx
git commit -m "feat: add LegacySection with image-text 2-column layout"
```

---

## Task 8: CollectionsSection Component

**Files:**

- Create: `components/CollectionsSection.tsx`
- Create: `__tests__/CollectionsSection.test.tsx`

- [X] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react'
import CollectionsSection from '@/components/CollectionsSection'

describe('CollectionsSection', () => {
  it('renders all three collection names', () => {
    render(<CollectionsSection />)
    expect(screen.getByText('MEN')).toBeInTheDocument()
    expect(screen.getByText('WOMEN')).toBeInTheDocument()
    expect(screen.getByText('LIMITED EDITION')).toBeInTheDocument()
  })

  it('renders the Exclusive badge on the limited collection', () => {
    render(<CollectionsSection />)
    expect(screen.getByText('Exclusive')).toBeInTheDocument()
  })
})
```

- [X] **Step 2: Run test to verify it fails**

```bash
npx jest __tests__/CollectionsSection.test.tsx --no-coverage
```

Expected: FAIL — "Cannot find module '@/components/CollectionsSection'"

- [X] **Step 3: Create `components/CollectionsSection.tsx`**

```tsx
import { collections } from '@/lib/data'

export default function CollectionsSection() {
  const large = collections.find(c => c.size === 'large')!
  const smalls = collections.filter(c => c.size === 'small')

  return (
    <section className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter h-auto md:h-[600px]">
        <a
          className="group relative col-span-1 md:col-span-8 overflow-hidden bg-surface-container flex items-end p-8 ghost-border transition-all duration-500 hover:border-primary-container/50 h-[400px] md:h-auto"
          href="#"
        >
          <img
            alt={large.alt}
            className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
            src={large.image}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
          <div className="relative z-10">
            {large.badge && (
              <span className="inline-block px-3 py-1 border border-outline-variant text-on-surface-variant font-label-caps text-[10px] uppercase tracking-widest mb-3 backdrop-blur-sm">
                {large.badge}
              </span>
            )}
            <h2 className="font-headline-md text-headline-md text-on-surface mb-2">{large.name}</h2>
            <span className="font-label-caps text-label-caps text-primary tracking-widest flex items-center gap-2 opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
              Explore <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </span>
          </div>
        </a>

        <div className="col-span-1 md:col-span-4 flex flex-col gap-gutter h-full">
          {smalls.map(c => (
            <a
              key={c.id}
              className="group relative flex-1 overflow-hidden bg-surface-container flex items-end p-8 ghost-border transition-all duration-500 hover:border-primary-container/50 min-h-[300px] md:min-h-0"
              href="#"
            >
              <img
                alt={c.alt}
                className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                src={c.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
              <div className="relative z-10">
                {c.badge && (
                  <span className={`inline-block px-3 py-1 border font-label-caps text-[10px] uppercase tracking-widest mb-3 backdrop-blur-sm ${
                    c.badgeVariant === 'exclusive'
                      ? 'border-primary/50 text-primary'
                      : 'border-outline-variant text-on-surface-variant'
                  }`}>
                    {c.badge}
                  </span>
                )}
                <h2 className="font-headline-sm text-headline-sm text-on-surface mb-2">{c.name}</h2>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [X] **Step 4: Run test to verify it passes**

```bash
npx jest __tests__/CollectionsSection.test.tsx --no-coverage
```

Expected: PASS

- [X] **Step 5: Commit**

```bash
git add components/CollectionsSection.tsx __tests__/CollectionsSection.test.tsx
git commit -m "feat: add CollectionsSection bento grid with Men/Women/Limited Edition cards"
```

---

## Task 9: FeaturedProducts Component

**Files:**

- Create: `components/FeaturedProducts.tsx`
- Create: `__tests__/FeaturedProducts.test.tsx`

- [X] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react'
import FeaturedProducts from '@/components/FeaturedProducts'

describe('FeaturedProducts', () => {
  it('renders section headline', () => {
    render(<FeaturedProducts />)
    expect(screen.getByText('Curated Selection')).toBeInTheDocument()
  })

  it('renders all 4 product names', () => {
    render(<FeaturedProducts />)
    expect(screen.getByText('The Obsidian Chrono')).toBeInTheDocument()
    expect(screen.getByText('The Aureum Classic')).toBeInTheDocument()
    expect(screen.getByText('Nocturne Diver')).toBeInTheDocument()
    expect(screen.getByText('Eclipse Skeleton')).toBeInTheDocument()
  })

  it('renders 4 Add to Cart buttons', () => {
    render(<FeaturedProducts />)
    expect(screen.getAllByText('ADD TO CART')).toHaveLength(4)
  })
})
```

- [X] **Step 2: Run test to verify it fails**

```bash
npx jest __tests__/FeaturedProducts.test.tsx --no-coverage
```

Expected: FAIL — "Cannot find module '@/components/FeaturedProducts'"

- [X] **Step 3: Create `components/FeaturedProducts.tsx`**

```tsx
import { products } from '@/lib/data'

export default function FeaturedProducts() {
  return (
    <section className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto bg-surface-container-lowest">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="font-display-lg text-display-lg-mobile md:text-headline-md text-on-surface mb-4">
            Curated Selection
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Masterpieces forged in darkness, designed for the light. Explore our most sought-after timepieces.
          </p>
        </div>
        <a
          className="font-label-caps text-label-caps text-on-surface hover:text-primary transition-colors uppercase tracking-widest border-b border-outline-variant/40 pb-1"
          href="#"
        >
          View All Timepieces
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map(product => (
          <div
            key={product.id}
            className="group flex flex-col ghost-border bg-surface hover:border-primary-container/30 transition-all duration-300"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#0c0f0f] flex items-center justify-center p-8">
              <img
                alt={product.alt}
                className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-110 drop-shadow-2xl"
                src={product.image}
              />
              {product.badge && (
                <div className="absolute top-4 left-4">
                  <span className={`px-2 py-1 border font-label-caps text-[10px] uppercase tracking-widest ${
                    product.badgeVariant === 'limited'
                      ? 'border-primary/50 text-primary'
                      : 'border-outline-variant text-on-surface-variant'
                  }`}>
                    {product.badge}
                  </span>
                </div>
              )}
            </div>

            <div className="p-6 flex justify-between items-end gap-4">
              <div className="flex flex-col gap-4 w-full">
                <div className="flex flex-col gap-2">
                  <h3 className="font-headline-sm text-body-lg text-on-surface">{product.name}</h3>
                  <p className="font-label-caps text-label-caps text-primary tracking-widest">{product.price}</p>
                </div>
                <button className="w-full py-3 border border-outline-variant/50 text-on-surface font-label-caps text-[10px] uppercase tracking-widest transition-all duration-300 hover:border-primary hover:text-primary active:scale-[0.98]">
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [X] **Step 4: Run test to verify it passes**

```bash
npx jest __tests__/FeaturedProducts.test.tsx --no-coverage
```

Expected: PASS

- [X] **Step 5: Commit**

```bash
git add components/FeaturedProducts.tsx __tests__/FeaturedProducts.test.tsx
git commit -m "feat: add FeaturedProducts 4-col grid with product cards and badges"
```

---

## Task 10: Footer Component

**Files:**

- Create: `components/Footer.tsx`
- Create: `__tests__/Footer.test.tsx`

- [X] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react'
import Footer from '@/components/Footer'

describe('Footer', () => {
  it('renders the brand name', () => {
    render(<Footer />)
    expect(screen.getByText('AURELINE')).toBeInTheDocument()
  })

  it('renders all footer links', () => {
    render(<Footer />)
    expect(screen.getByText('COLLECTIONS')).toBeInTheDocument()
    expect(screen.getByText('COMPANY')).toBeInTheDocument()
    expect(screen.getByText('SUPPORT')).toBeInTheDocument()
    expect(screen.getByText('PRIVACY')).toBeInTheDocument()
    expect(screen.getByText('PRESS')).toBeInTheDocument()
  })
})
```

- [X] **Step 2: Run test to verify it fails**

```bash
npx jest __tests__/Footer.test.tsx --no-coverage
```

Expected: FAIL — "Cannot find module '@/components/Footer'"

- [X] **Step 3: Create `components/Footer.tsx`**

```tsx
const FOOTER_LINKS = ['COLLECTIONS', 'COMPANY', 'SUPPORT', 'PRIVACY', 'PRESS']

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest w-full px-margin-mobile md:px-margin-desktop py-section-padding flex flex-col md:flex-row justify-between items-start gap-gutter max-w-container-max mx-auto border-t border-outline-variant/30">
      <div className="flex flex-col gap-4">
        <span className="font-display-lg text-headline-sm text-primary uppercase tracking-widest">
          AURELINE
        </span>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xs">
          © 2024 AURELINE. TIMELESS PRECISION.
        </p>
      </div>

      <div className="flex flex-wrap gap-x-12 gap-y-6 mt-8 md:mt-0">
        {FOOTER_LINKS.map(link => (
          <a
            key={link}
            className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300 focus:underline decoration-primary underline-offset-4"
            href="#"
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  )
}
```

- [X] **Step 4: Run test to verify it passes**

```bash
npx jest __tests__/Footer.test.tsx --no-coverage
```

Expected: PASS

- [X] **Step 5: Commit**

```bash
git add components/Footer.tsx __tests__/Footer.test.tsx
git commit -m "feat: add Footer component with brand and nav links"
```

---

## Task 11: Page Assembly

**Files:**

- Modify: `app/page.tsx`

- [X] **Step 1: Replace `app/page.tsx` with the full page**

```tsx
import TopNav from '@/components/TopNav'
import HeroSection from '@/components/HeroSection'
import LegacySection from '@/components/LegacySection'
import CollectionsSection from '@/components/CollectionsSection'
import FeaturedProducts from '@/components/FeaturedProducts'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <TopNav />
      <main className="flex-grow">
        <HeroSection />
        <LegacySection />
        <CollectionsSection />
        <FeaturedProducts />
      </main>
      <Footer />
    </>
  )
}
```

- [X] **Step 2: Run all tests to verify nothing is broken**

```bash
npx jest --no-coverage
```

Expected: All test suites PASS.

- [X] **Step 3: Start the dev server and visually verify**

```bash
npm run dev
```

Open `http://localhost:3000` in a browser. Verify:

- Nav is fixed and glassy
- Hero is full-screen with correct overlay
- Legacy section shows 2-column layout
- Collections bento shows large Men card + 2 stacked small cards
- Featured Products shows 4 cards in a grid
- Footer at the bottom

- [X] **Step 4: Commit**

```bash
git add app/page.tsx
git commit -m "feat: assemble homepage from section components"
```

---

## Task 12: Final Polish and Validation

**Files:**

- Modify: `next.config.ts` (if needed)

- [X] **Step 1: Run the full test suite and confirm all pass**

```bash
npx jest --no-coverage
```

Expected: All 6 test files pass.

- [X] **Step 2: Run TypeScript type check**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [X] **Step 3: Run ESLint**

```bash
npx eslint . --ext .ts,.tsx
```

Expected: No errors.

- [X] **Step 4: Build for production**

```bash
npm run build
```

Expected: Build succeeds with no errors.

- [X] **Step 5: Final commit**

```bash
git add -A
git commit -m "chore: verify build, types, and lint pass for production"
```

---

## Self-Review

**Spec coverage:**

- ✅ React/Next.js — App Router with TypeScript
- ✅ Tailwind CSS — full token system ported from reference HTML
- ✅ Visual content from `.md` file — all sections, colors, fonts, classes ported faithfully
- ✅ TopNav — logo, links, icons, mobile menu button
- ✅ Hero — fullscreen, overlay, headline, CTA
- ✅ Legacy/About — 2-col with grayscale hover image
- ✅ Collections bento — 12-col grid, Men large, Women+Limited stacked
- ✅ Featured Products — 4-col grid, badges, Add to Cart
- ✅ Footer — brand, copyright, nav links
- ✅ Custom CSS classes (glass-nav, ghost-border, gold-glow)
- ✅ Google Fonts (Playfair Display, Inter, Material Symbols)

**Placeholder scan:** None found. All code blocks contain complete implementations.

**Type consistency:** `Product.badgeVariant` used as `'default' | 'limited' | 'new' | null` — consistent in both `data.ts` and `FeaturedProducts.tsx`. `Collection.badgeVariant` as `'exclusive' | null` — consistent in `data.ts` and `CollectionsSection.tsx`.
