# TRISULA™ — Style Reference
> Ecological innovation hub: empowering communities through sustainability, circular economy, and environmental literacy.

**Theme:** light

TRISULA's visual identity combines ecological awareness, educational empowerment, and modern community engagement. The interface is built upon a bright white canvas accented by vibrant greens representing environmental growth and fresh blues symbolizing water, nature, and sustainability. The design language emphasizes rounded iOS-inspired components, floating cards, soft shadows, and spacious layouts that create a friendly, modern, and trustworthy experience.

Typography relies entirely on Plus Jakarta Sans, providing consistency, readability, and a contemporary Indonesian identity. Visual elements should feel optimistic, youthful, and community-driven while maintaining professionalism suitable for government, education, and social impact initiatives.

---

## Tokens — Colors

| Name | Value | Token | Role |
|--------|---------|---------|---------|
| Canvas White | `#FFFFFF` | `--color-canvas-white` | Primary page background and card surfaces |
| Soft Eco White | `#F8FAF8` | `--color-soft-eco-white` | Secondary backgrounds and section alternation |
| Eco Mist | `#F4F7F5` | `--color-eco-mist` | Subtle background tint |
| Deep Forest | `#007C3E` | `--color-deep-forest` | Primary brand green, CTA accents |
| Growth Green | `#8BC61F` | `--color-growth-green` | Primary highlight color |
| Leaf Green | `#BEEA36` | `--color-leaf-green` | Decorative accents and illustrations |
| Spring Green | `#D7F08F` | `--color-spring-green` | Soft backgrounds and badges |
| River Blue | `#12A8EC` | `--color-river-blue` | Secondary accent color |
| Sky Blue | `#4DC6FF` | `--color-sky-blue` | Interactive highlights |
| Midnight Charcoal | `#111827` | `--color-midnight-charcoal` | Headings and primary text |
| Slate Gray | `#4B5563` | `--color-slate-gray` | Secondary text |
| Border Gray | `#E5E7EB` | `--color-border-gray` | Borders and dividers |
| Success Green | `#16A34A` | `--color-success-green` | Positive indicators |
| Soft Green Gradient | `linear-gradient(135deg,#BEEA36 0%,#8BC61F 100%)` | `--gradient-soft-green` | Hero accents |
| Nature Gradient | `linear-gradient(135deg,#12A8EC 0%,#8BC61F 100%)` | `--gradient-nature` | Decorative backgrounds |

---

## Tokens — Typography

### Plus Jakarta Sans — Used throughout the entire interface for headings, body text, navigation, buttons, and labels. · `--font-plus-jakarta-sans`

- **Substitute:** system-ui, sans-serif
- **Weights:** 400, 500, 600, 700, 800
- **Sizes:** 12px, 14px, 16px, 18px, 24px, 32px, 40px, 52px, 72px
- **Line height:** 1.05, 1.12, 1.15, 1.20, 1.30, 1.50, 1.60
- **Letter spacing:** -0.0700em at 72px, -0.0600em at 52px, -0.0500em at 40px, -0.0400em at 32px
- **OpenType features:** `"calt" 0`
- **Role:** Single typography system for all content, ensuring consistency and modern visual identity.

---

### Type Scale

| Role | Size | Line Height | Letter Spacing | Token |
|--------|--------|--------|--------|--------|
| caption | 12px | 1.4 | -0.01em | `--text-caption` |
| body-sm | 14px | 1.5 | -0.01em | `--text-body-sm` |
| body | 16px | 1.6 | -0.01em | `--text-body` |
| body-lg | 18px | 1.6 | -0.02em | `--text-body-lg` |
| subheading | 24px | 1.3 | -0.03em | `--text-subheading` |
| heading-sm | 32px | 1.2 | -0.04em | `--text-heading-sm` |
| heading | 40px | 1.15 | -0.05em | `--text-heading` |
| heading-lg | 52px | 1.12 | -0.06em | `--text-heading-lg` |
| display | 72px | 1.05 | -0.07em | `--text-display` |

---

## Tokens — Spacing & Shapes

**Base unit:** 4px

**Density:** comfortable

### Spacing Scale

| Name | Value | Token |
|------|-------|-------|
| 4 | 4px | `--spacing-4` |
| 8 | 8px | `--spacing-8` |
| 12 | 12px | `--spacing-12` |
| 16 | 16px | `--spacing-16` |
| 20 | 20px | `--spacing-20` |
| 24 | 24px | `--spacing-24` |
| 32 | 32px | `--spacing-32` |
| 40 | 40px | `--spacing-40` |
| 48 | 48px | `--spacing-48` |
| 64 | 64px | `--spacing-64` |
| 80 | 80px | `--spacing-80` |
| 120 | 120px | `--spacing-120` |
| 160 | 160px | `--spacing-160` |

---

### Border Radius

| Element | Value |
|---------|--------|
| cards | 24px |
| largeCards | 32px |
| buttons | 999px |
| pills | 999px |
| inputs | 16px |
| default | 20px |
| circularElements | 9999px |

---

### Shadows

| Name | Value | Token |
|------|-------|-------|
| subtle | `0 1px 2px rgba(0,0,0,.04)` | `--shadow-subtle` |
| md | `0 8px 24px rgba(15,23,42,.08)` | `--shadow-md` |
| lg | `0 20px 40px rgba(15,23,42,.10)` | `--shadow-lg` |
| hover | `0 24px 48px rgba(15,23,42,.12)` | `--shadow-hover` |

---

### Layout

- **Page max-width:** 1280px
- **Content width:** 1200px
- **Section gap:** 160px
- **Card gap:** 24px
- **Grid gap:** 24px
- **Container padding:** 24px

---

## Components

### Primary Filled Button

**Role:** Call to action

Filled with Deep Forest (`#007C3E`), text in Canvas White (`#FFFFFF`). Uses fully rounded pill shape and subtle shadow. Reserved for primary actions.

---

### Secondary Button

**Role:** Secondary action

White background with Border Gray border. Text uses Midnight Charcoal. Used for less prominent actions.

---

### Pill Button

**Role:** Navigation tags and filters

Spring Green background with Deep Forest text. Fully rounded and compact.

---

### Outline Button

**Role:** Alternative navigation action

Transparent background with Border Gray outline. Rounded pill shape and minimal visual weight.

---

### Feature Card

**Role:** Program showcase

Canvas White background, 24px border-radius, medium shadow, generous spacing. Used throughout the landing page.

---

### Floating Statistic Card

**Role:** Hero metrics

White floating card with soft shadow, rounded corners, and compact information hierarchy.

---

### Gallery Card

**Role:** Documentation showcase

Large image container with rounded corners, hover zoom effect, and optional overlay content.

---

### Team Card

**Role:** Team member showcase

Portrait image, name, role, and social links. Uses large radius and soft shadow.

---

### Partner Card

**Role:** Institutional collaboration

Logo-centered card with minimal styling and neutral background.

---

### Section Label

**Role:** Category marker

Small pill-shaped badge used above section headings.

---

## Do's and Don'ts

### Do

- Use Plus Jakarta Sans for the entire interface.
- Use white as the dominant background color.
- Use green as the primary brand identity.
- Use blue as a secondary accent only.
- Maintain large rounded corners.
- Use floating cards with soft shadows.
- Prioritize clean spacing and readability.
- Use environmental and community-oriented imagery.
- Keep layouts open and breathable.

### Don't

- Avoid dark themes as the primary experience.
- Avoid sharp corners.
- Avoid heavy shadows.
- Avoid overly saturated gradients.
- Avoid more than two accent colors in the same component.
- Avoid enterprise-style UI patterns.
- Avoid cluttered layouts.

---

## Surfaces

| Level | Name | Value | Purpose |
|-------|------|-------|---------|
| 0 | Canvas White | `#FFFFFF` | Primary page background |
| 1 | Soft Eco White | `#F8FAF8` | Alternating section background |
| 2 | Eco Mist | `#F4F7F5` | Elevated background surfaces |
| 3 | Spring Green | `#D7F08F` | Accent surface for badges and highlights |

---

## Elevation

- **Feature Card:** `0 8px 24px rgba(15,23,42,.08)`
- **Hover Card:** `0 24px 48px rgba(15,23,42,.12)`
- **Button Shadow:** `0 4px 12px rgba(15,23,42,.08)`
- **Floating Hero Card:** `0 20px 40px rgba(15,23,42,.10)`

---

## Imagery

Imagery should emphasize:

- Waterfalls
- Rivers
- Forest landscapes
- Community empowerment
- Educational activities
- Environmental workshops
- Circular economy products
- Youth engagement
- Sustainable development

Photography should feel natural, bright, optimistic, authentic, and community-driven.

---

## Layout

The page follows a modern startup-inspired structure with environmental branding.

1. Navbar
2. Hero
3. About
4. Problems
5. Three Pillars
6. Solutions
7. Impact
8. Gallery
9. Roadmap
10. Team
11. Partners
12. CTA
13. Footer

Content should alternate between white and soft eco-white backgrounds to establish rhythm while preserving clarity.

---

## Motion

### Reveal On Scroll

Opacity:
`0 → 1`

Translate:
`translateY(40px) → translateY(0px)`

Duration:
`0.8s`

---

### Hover Lift

Translate:
`translateY(0px) → translateY(-6px)`

Shadow:
`md → hover`

Duration:
`0.3s`

---

### Image Zoom

Scale:
`1 → 1.05`

Duration:
`0.4s`

---

## Similar Brands

- Apple
- Ecosia
- WWF
- National Geographic Education
- Notion
- Linear
- Arc Browser

---

## Quick Color Reference

```txt
Primary Green : #8BC61F
Secondary Green : #007C3E
Accent Blue : #12A8EC

Background : #FFFFFF
Surface : #F8FAF8
Text : #111827
Border : #E5E7EB
```

---

## Design Keywords

```txt
Eco-friendly
Educational
Community-driven
Nature-inspired
Youthful
Modern
Rounded
Soft Shadow
Clean Layout
Optimistic
```