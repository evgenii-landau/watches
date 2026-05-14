---
name: Aureline
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#37393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#4a4949'
  on-secondary-container: '#bab8b7'
  tertiary: '#d1cecd'
  on-tertiary: '#313030'
  tertiary-container: '#b5b2b2'
  on-tertiary-container: '#464545'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474646'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c9c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474646'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '400'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '400'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 40px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '300'
    lineHeight: 28px
    letterSpacing: 0.01em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.15em
spacing:
  base: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 80px
  margin-mobile: 20px
  section-padding: 120px
---
## Brand & Style

This design system embodies "Midnight Luxury"—an aesthetic defined by deep, cinematic shadows and the precise glint of precious metals. The target audience consists of discerning collectors who value heritage, precision, and understated opulence. The UI should evoke a sense of timelessness and quiet confidence, mirroring the experience of unboxing a high-end timepiece at night.

The visual direction is a fusion of **Minimalism** and **Glassmorphism**. It relies on vast amounts of negative space to create a "gallery" feel, where products are treated as art. Glassmorphism is used sparingly for navigation and overlays to provide depth without cluttering the dark canvas. Subtle gold accents serve as functional "jewelry" for the interface, guiding the eye to key interactions.

## Colors

The palette is anchored in high-contrast darkness to allow the champagne gold to radiate.

- **Primary (Champagne Gold):** #D4AF37. Used exclusively for brand moments, primary CTAs, and active states. It represents the craftsmanship of the watch movements.
- **Secondary (Midnight Charcoal):** #121212. The primary surface color for large containers and background sections.
- **Tertiary (Rich Black):** #080808. Used for the base background of the application to provide ultimate depth and "pure black" contrast for photography.
- **Neutral (Crisp White):** #FFFFFF. Reserved for high-readability body text and critical labels.
- **Accents:** Semi-transparent variations of the primary gold (10-20% opacity) are used for glassmorphic borders and hover states.

## Typography

This design system utilizes a classic editorial pairing to balance heritage with modern utility.

- **Headlines:** Use **Playfair Display**. It should be set with generous leading and slight negative letter-spacing for large display sizes to create an "expensive" feel. For product names, use the Regular or Medium weight.
- **Body & Interface:** Use **Inter**. Set body text in a light or regular weight to maintain a clean, airy feel against the dark background.
- **Labels:** Small labels and navigational elements should be set in Inter with increased letter-spacing and uppercase styling to mimic the engravings found on a watch dial.

## Layout & Spacing

This design system employs a **Fixed Grid** system for desktop to ensure product photography remains perfectly centered and impactful, transitioning to a fluid model for mobile.

- **Desktop (1440px+):** 12-column grid with a 1440px max-width. Use ultra-wide 80px side margins to isolate content and create a sense of exclusivity.
- **Tablet (768px - 1439px):** 8-column grid with 40px margins.
- **Mobile (<767px):** 4-column grid with 20px margins.

The vertical rhythm is defined by large "breathing rooms." Sections should be separated by at least 120px of whitespace to prevent the UI from feeling "crowded," which is antithetical to luxury branding.

## Elevation & Depth

Depth is conveyed through light and transparency rather than heavy shadows.

- **Glassmorphism:** Navigation bars and modal overlays use a 20px backdrop blur with a 10% white or 5% gold tint. This creates a "frosted sapphire crystal" effect.
- **Tonal Layering:** The base layer is `#080808`. Interactive cards or secondary containers sit on `#121212`.
- **Gold Outlines:** Instead of shadows, use 1px "Ghost Borders" in Champagne Gold (#D4AF37) at 20-30% opacity to define the edges of cards and inputs.
- **Ambient Glow:** For primary buttons or featured products, use a very soft, diffused gold outer glow (spread 20px, opacity 10%) to simulate light reflecting off polished metal.

## Shapes

The shape language is **Sharp (0)**.

In luxury watchmaking, precision is paramount. This design system uses 90-degree corners for all primary containers, buttons, and imagery to reflect the architectural lines of a watch case and the precision of the movement. Avoid rounded corners entirely, as sharp edges convey a more "bespoke" and authoritative aesthetic.

## Components

- **Buttons:** Primary buttons are solid Champagne Gold (#D4AF37) with black text. Secondary buttons are transparent with a 1px gold border and white text. All buttons use sharp corners.
- **Input Fields:** Minimalist design with only a bottom border (1px white, 40% opacity). On focus, the border turns solid gold.
- **Cards:** No background or very subtle `#121212` fill. Depth is achieved via a 1px low-opacity gold border and high-quality photography that breaks the container's vertical bounds.
- **Navigation:** A fixed glassmorphic top bar. Links are set in uppercase Inter with high letter-spacing.
- **Product Tiles:** Focus on the "Macro View." Imagery should be high-contrast, showing details of the watch face. Price and name are positioned with generous padding.
- **Chips/Status:** Used for "In Stock" or "Limited Edition" tags. Small, uppercase, with a 1px border; no background fill.
- **Carousel Indicators:** Thin horizontal lines rather than dots, emphasizing the linear precision of the brand.
