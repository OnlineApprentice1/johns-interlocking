# Design Context — Johns Interlocking

## Archetype
- **Name:** quarry-face-geometric-earth
- **Colour family:** Earth (hue 90-120 OKLCH)
- **Profile:** profile-earth.css (rounded cards, soft shadows, organic shapes)
- **Visual identity:** A working stone quarry — raw exposed rock faces, geometric cuts in natural material. Angular interlocking shapes, heavy and grounded. Warm stone tones from pale limestone to raw granite.
- **This site should feel:** grounded, monumental, precision
- **This site should NOT feel:** generic, delicate, corporate

## Brand Token Overrides (from mood: grounded, monumental, precision)
- **Animation base duration:** 0.6s (deliberate, weighty — stone doesn't rush)
- **Stagger delay:** 0.10s (measured, not frantic)
- **Heading font-weight override:** 700 (Oswald condensed at 700 = monumental)
- **Preferred section density:** mixed (spacious heroes/CTA + compact stats)
- **Border treatment:** shadow-based depth (earth profile default)
- **Hover intensity:** moderate (subtle lift + shadow grow)
- **Layout tendency:** asymmetric with geometric precision

## Expanded Colour Tokens

| Token | Value | Use For |
|-------|-------|---------|
| --clr-primary | `oklch(50% 0.07 95)` | Warm stone brown: CTA buttons, key highlights |
| --clr-primary-light | `oklch(65% 0.07 95)` | Hover states, emphasis |
| --clr-primary-muted | `oklch(50% 0.035 95)` | Subtle backgrounds, tints |
| --clr-accent | `oklch(70% 0.12 80)` | Quarry dust gold: badges, dividers, highlights |
| --clr-accent-muted | `oklch(70% 0.072 80)` | Accent backgrounds |
| --clr-surface-1 | `oklch(95% 0.008 95)` | Page background (pale limestone) |
| --clr-surface-2 | `oklch(92% 0.012 95)` | Card backgrounds |
| --clr-surface-3 | `oklch(87% 0.018 95)` | Borders, elevated surfaces |
| --clr-surface-4 | `oklch(82% 0.022 95)` | Hover states |
| --clr-text-primary | `oklch(18% 0.01 95)` | Main text (dark stone) |
| --clr-text-secondary | `oklch(38% 0.015 95)` | Supporting text |
| --clr-text-muted | `oklch(52% 0.015 95)` | Labels, captions |

### Opacity Rules
- Gradient overlays on dark backgrounds: minimum 0.15 opacity
- Text on dark backgrounds: use surface-1 text tokens
- Subtle backgrounds: `bg-primary/10` to `bg-primary/20`
- Chisel-cut line: `color-mix(in oklch, var(--clr-accent) 40%, transparent)` minimum

### Hardcoded Colour Rules
- CSS keyframes: use `color-mix(in oklch, var(--clr-primary) 40%, transparent)` NOT raw values
- Inline JSX: use `var(--clr-*)` tokens or `palette.ts` — NOT duplicated OKLCH
- OG images: use `palette.ts` hex values

## Typography
- **Heading:** `var(--font-heading)` — Oswald (condensed, industrial, muscular) at weight 700
- **Body:** `var(--font-body)` — Work Sans (professional, stable, readable)
- **Scale:** Use type classes from typography.css — DO NOT hardcode text-4xl etc.

## Signature Effects

### 1. Quarry-Block Layout (Services Section)
Service cards arranged as interlocking rectangles of different sizes — no gaps — forming a stone-wall pattern. Use CSS Grid with spanning cells.
```tsx
// Grid pattern: 3 cols, cards span different widths
<div className="grid grid-cols-3 gap-0">
  <div className="col-span-2 ...">Service 1 (wide)</div>
  <div className="col-span-1 ...">Service 2 (narrow)</div>
  <div className="col-span-1 ...">Service 3 (narrow)</div>
  <div className="col-span-2 ...">Service 4 (wide)</div>
  <div className="col-span-3 ...">Service 5 (full-width)</div>
</div>
```

### 2. Chisel-Cut Headings
Apply `.chisel-cut` class from archetype.css to section headings. A subtle horizontal line through the vertical centre suggesting chisel marks in stone.
```tsx
<h2 className="type-section chisel-cut">Our Services</h2>
```

### 3. Stone-Slab Dividers
Use `.divider-stone-slab` from archetype.css between select sections. Heavy, textured horizontal dividers with offset shadow.
```tsx
<div className="divider-stone-slab" aria-hidden="true" />
```

## Layout Rules for This Build
- **Hero layout:** Angular geometric blocks via clip-path — use SectionFullBleed as container
- **Primary card pattern:** Quarry-block interlocking grid (custom, not standard grid)
- **Container width variety:**
  - Narrow: `max-w-4xl` (stats, testimonials)
  - Standard: `max-w-6xl` (services, process)
  - Wide: `max-w-7xl` (gallery)
  - Full-bleed: hero, CTA
- **Section spacing:**
  - `section-spacious`: hero, CTA
  - `section-standard`: gallery, services, process, testimonials
  - `section-compact`: stats
- **Section dividers:** stone-slab-dividers between hero→gallery and stats→testimonials; whitespace elsewhere
- **Section backgrounds:**
  - `section-bg-deep` or `section-bg-dark-stone`: stats (dark contrast band)
  - `section-bg-gradient` / `section-bg-quarry`: hero, services
  - Default `var(--clr-surface-1)`: gallery, process, testimonials
  - `section-bg-dark-stone`: CTA (dark, impactful)

## Anti-Patterns for This Build
- Do NOT center every heading — gallery + services should be left-aligned
- Do NOT use symmetrical 3-column grids — use quarry-block interlocking layout for services
- Do NOT use the same section-bg for every section — at least 3 distinct backgrounds
- Do NOT make all sections the same density — mix spacious, standard, compact
- Do NOT use `text-base-content/50` — use `var(--clr-text-secondary)` minimum
- Do NOT use emoji icons — use Lucide React: Layers, Cuboid, Mountain, Shovel, Hammer
- Do NOT use `.card-archetype` — use `.card-featured`, `.card-standard`, `.card-compact`
- Do NOT hardcode max-w-7xl everywhere — vary container widths
- Do NOT use transition-all — specify exact properties

## What Already Exists (import paths)
- `@/components/Reveal` — scroll-triggered animation wrapper
- `@/components/StaggerGroup` — group stagger delay
- `@/components/effects/WaveDivider` — wave section divider
- `@/components/effects/GradientSweep` — animated gradient overlay
- `@/components/effects/GlowCursor` — mouse-following glow
- `@/components/layouts/SectionFullBleed` — full-width container
- `@/components/layouts/SectionBentoGrid` — bento grid layout
- `@/components/layouts/SectionZigzag` — alternating content
- `@/components/layouts/SectionStatsBar` — stats row
- `@/components/layouts/SectionEditorial` — editorial text layout
- `@/components/layouts/SectionOffsetGrid` — offset card grid
- `@/components/layouts/SectionAsymmetricSplit` — asymmetric two-col
- `@/components/layouts/SectionStackedCards` — stacked card layout
- `@/config/site` — business info (name, phone, email, etc.)
- `@/lib/palette` — colour values as TS constants for server components

## Placeholder Images (Unsplash)
| Use | URL |
|-----|-----|
| Hero / patio | `https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=1080&fit=crop&q=80` |
| Stone pathway | `https://images.unsplash.com/photo-1572025442646-866d16c84a54?w=800&h=600&fit=crop&q=80` |
| Stone wall | `https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop&q=80` |
| Brick detail | `https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?w=800&h=600&fit=crop&q=80` |
| Garden design | `https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=600&fit=crop&q=80` |
| House exterior | `https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop&q=80` |
| Fireplace | `https://images.unsplash.com/photo-1551524559-8af4e6624178?w=800&h=600&fit=crop&q=80` |
| Manicured lawn | `https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&h=600&fit=crop&q=80` |

## Icon Mapping (Lucide React)
- Driveways: `Car` or `Home`
- Patios: `Flame` (fire pit) or `UtensilsCrossed` (outdoor kitchen)
- Walkways: `Footprints` or `ArrowRight`
- Retaining Walls: `Layers` or `Mountain`
- Steps & Porches: `DoorOpen` or `ArrowUp`
- General quality: `Shield`, `Award`, `CheckCircle`
- Process: `Shovel`, `Cuboid`, `Hammer`, `Sparkles`

## DaisyUI 5 Syntax Reminder
```css
@plugin "daisyui/theme" {
  name: "quarry";
  primary: oklch(...);
}
```

## Tailwind CSS v4 Reminder
- `@import "tailwindcss"` not `@tailwind base/components/utilities`
- Custom tokens in `@theme inline { }` blocks
- OKLCH everywhere, not hex/HSL
