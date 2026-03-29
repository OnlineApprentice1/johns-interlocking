# Implementation Plan — Johns Interlocking

## Section Order
hero → gallery → services → process → stats → testimonials → cta

## Animation Assignments
hero=clip-reveal+parallax, gallery=scale-up+wave, services=slide-left+cascade, process=fade-up+cascade, stats=blur-sharpen+counter+fan, testimonials=rotate-in+wave, cta=none

## Layout Variants
7 sections using 5 distinct layouts. Gallery, services, and process each have unique structures.

## Signature Moves
quarry-block-layout (services), chisel-cut-headings (all sections), stone-slab-dividers (select transitions)

## Page Counts
Homepage (7 sections) + Services + About + Contact + Privacy + Terms = 6 pages

---

## Phase 4 Tasks (Structure)

### Task 1: Header
- **Component:** `src/components/Header.tsx`
- **Layout:** Sticky top bar — logo left, nav links centre, CTA button right. Mobile: hamburger menu with slide-down panel.
- **Animation:** None on header itself — immediate render for LCP.
- **Anti-pattern:** Do NOT use a transparent header that overlaps content. Solid background matching surface-1.
- **Responsive:** Mobile (<640px): hamburger + full-width dropdown. Tablet (640-1023px): condensed nav. Desktop (1024px+): full horizontal nav.
- **Acceptance:** Logo links to /, nav links to /services, /about, /contact. CTA "Free Estimate" button uses btn-profile. Phone number visible on desktop.

### Task 2: Footer
- **Component:** `src/components/Footer.tsx`
- **Layout:** 4-column grid on desktop — brand/tagline, services links, quick links (about, contact, FAQ), contact info. Bottom bar: copyright + privacy/terms links.
- **Animation:** None — static.
- **Anti-pattern:** Do NOT center all text. Left-align columns. Do NOT use emoji icons.
- **Responsive:** Mobile: single column stacked. Tablet: 2x2 grid. Desktop: 4 columns.
- **Acceptance:** All links work. Phone is a tel: link. Email is a mailto: link. Privacy and terms linked. Service area listed. Copyright with current year.

### Task 3: Reveal + StaggerGroup
- **Components:** `src/components/Reveal.tsx`, `src/components/StaggerGroup.tsx`
- **Layout:** Wrapper components — no visual layout. Reveal wraps sections with entrance animations. StaggerGroup wraps groups of items (cards, stats) with cascade delay.
- **Animation:** Reveal supports: fade-up, slide-left, slide-right, scale-up, clip-reveal, blur-sharpen, rotate-in, none. StaggerGroup supports: cascade, fan, wave, pop. All use `useReducedMotion`.
- **Anti-pattern:** Do NOT animate on every scroll — only first time in view (once: true).
- **Responsive:** Reduced stagger delay on mobile (0.06s vs 0.10s).
- **Acceptance:** All 7 entrance types work. StaggerGroup cascades children with configurable delay. Reduced motion skips all animation.

---

## Phase 5 Tasks (Homepage)

### Task 4: Hero Section
- **Component:** `src/components/sections/Hero.tsx`
- **Layout:** Full-bleed viewport height. Angular interlocking geometric shapes via CSS clip-path, each block in a slightly different stone tone (surface-1 through surface-4 + primary-muted). Business name in `type-hero` on the largest block. Subtitle + CTA below. Asymmetric — text block in the left 60%.
- **Animation:** clip-reveal entrance (blocks reveal sequentially, 0.15s stagger). Parallax on background blocks (useScroll + useTransform).
- **Anti-pattern:** Do NOT centre text. Do NOT use a simple background image. The geometric blocks ARE the design.
- **Responsive:** Mobile: simplified to 2-3 blocks stacked, text centred. Tablet: 4 blocks. Desktop: 5-6 interlocking blocks with full clip-path geometry.
- **Acceptance:** Blocks are visible and create a mosaic effect. At least 4 different stone tones visible. Hero text readable (contrast ratio 4.5:1+). CTA uses btn-profile. Section-spacious padding.
- **Images:** `https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=1080&fit=crop&q=80` as background in largest block.

### Task 5: Gallery Section
- **Component:** `src/components/sections/Gallery.tsx`
- **Layout:** Masonry-style grid — 3 columns on desktop, mix of 1:1 and 2:3 aspect ratios. Use CSS grid with row-span variation. Images have quarry-cut clip-path on alternating corners. Max-w-7xl container.
- **Animation:** scale-up entrance on section. Wave stagger on individual images (0.08s delay).
- **Anti-pattern:** Do NOT use a uniform grid of same-sized images. Vary sizes for visual interest.
- **Responsive:** Mobile: 2 columns. Tablet: 2-3 columns. Desktop: 3 columns with spanning.
- **Acceptance:** 6 gallery images visible. At least 2 sizes visible. Images use next/image with proper alt text. Quarry-cut clip-path on at least 2 images. Section-standard padding. Chisel-cut heading.
- **Images:** Mix from placeholder-images: patio, stone pathway, brick detail, garden design, house exterior, stone wall.

### Task 6: Services Section
- **Component:** `src/components/sections/Services.tsx`
- **Layout:** **Quarry-block layout** (signature move). 5 service cards arranged as interlocking rectangles — CSS grid with col-span-2 and col-span-1 alternating. No gaps between blocks. Each card has icon (Lucide), heading (type-card), short description. Max-w-6xl container. Left-aligned heading.
- **Animation:** slide-left entrance. Cascade stagger on cards (0.10s delay).
- **Anti-pattern:** Do NOT use symmetrical 3-column grid. Do NOT use card-featured for all — mix card-standard + card-featured for the primary service (driveways).
- **Responsive:** Mobile: single column stack. Tablet: 2 columns. Desktop: 3 columns with spanning (2-1, 1-2, 3-wide pattern).
- **Acceptance:** All 5 services visible with Lucide icons. Interlocking layout visible on desktop. Cards use profile card tiers. Section-standard padding. Chisel-cut heading.

### Task 7: Process Section
- **Component:** `src/components/sections/Process.tsx`
- **Layout:** SectionZigzag — 5 steps alternating left/right. Each step: number badge, heading, description, small icon. Emphasizes proper base preparation story (excavation → gravel → compaction → laying → polymeric sand). Max-w-6xl container.
- **Animation:** fade-up entrance. Cascade stagger on steps (0.12s delay).
- **Anti-pattern:** Do NOT use a simple numbered list. Do NOT use same layout as services.
- **Responsive:** Mobile: vertical timeline (all steps stacked left-aligned). Desktop: zigzag alternating.
- **Acceptance:** 5 process steps visible. Each has number, title, description. Zigzag visible on desktop. Step numbers use badge-label. Section-standard padding. Chisel-cut heading.

### Task 8: Stats Section
- **Component:** `src/components/sections/StatsBar.tsx`
- **Layout:** SectionStatsBar — 4 stats in a horizontal row. Dark background (section-bg-dark-stone). Numbers: 15+ (years), 800+ (projects), 500,000+ (sq ft), Lifetime (warranty). Max-w-4xl container, narrow and focused.
- **Animation:** blur-sharpen entrance. Counter animation on numbers. Fan stagger.
- **Anti-pattern:** Do NOT use light background — this MUST contrast with surrounding sections. Do NOT use small numbers — go bold (type-hero sized numbers).
- **Responsive:** Mobile: 2x2 grid. Desktop: 4 across.
- **Acceptance:** 4 stats visible. Numbers are large and bold. Dark background provides contrast. Counter animation on numbers. Section-compact padding.

### Task 9: Testimonials Section
- **Component:** `src/components/sections/Testimonials.tsx`
- **Layout:** SectionOffsetGrid — 5-6 testimonial cards offset on a staggered grid. Each card: quote text, customer first name, neighbourhood. Card-standard styling. Max-w-6xl container.
- **Animation:** rotate-in entrance. Wave stagger (0.10s).
- **Anti-pattern:** Do NOT use a carousel/slider. Do NOT use star ratings (looks fake). Do NOT centre all text in cards.
- **Responsive:** Mobile: single column. Tablet: 2 columns. Desktop: 3 columns with offset.
- **Acceptance:** 5-6 testimonial quotes visible. Each has name + neighbourhood. Cards use card-standard from profile. Offset layout visible on desktop. Section-standard padding. Chisel-cut heading.

### Task 10: CTA Section
- **Component:** `src/components/sections/CTA.tsx`
- **Layout:** SectionFullBleed — dark stone background (section-bg-dark-stone). Centred text: compelling headline (type-section), supporting line (type-body-lg), phone number (type-hero), CTA button (btn-profile). Grain overlay for texture.
- **Animation:** none (intentional stillness — let the message land).
- **Anti-pattern:** Do NOT add complex animation here. Do NOT make the phone number small.
- **Responsive:** All sizes: centred, stacked. Phone number scales with type-hero.
- **Acceptance:** Dark background contrasts with page. Phone is a tel: link, large and prominent. CTA button uses btn-profile. Grain overlay visible. Section-spacious padding.

---

## Phase 6 Tasks (Inner Pages)

### Task 11: Services Page
- **Component:** `src/app/services/page.tsx`
- **Layout:** Showcase-grid — hero banner with page title, then each of 5 services gets its own section: large image left/right alternating (SectionZigzag pattern), heading, detailed description (3-4 paragraphs), bullet points of what's included. FAQ section at bottom with 8 questions. Max-w-6xl container.
- **Animation:** fade-up entrance per service block, cascade on FAQ items.
- **Anti-pattern:** Do NOT repeat the homepage services layout. This page goes DEEP on each service. Do NOT use the quarry-block grid here.
- **Responsive:** Mobile: stacked (image, then text). Desktop: zigzag alternating.
- **Acceptance:** 5 detailed service sections. Each has image + multi-paragraph description. 8 FAQ items at bottom. Proper page metadata. Chisel-cut headings.

### Task 12: About Page
- **Component:** `src/app/about/page.tsx`
- **Layout:** Story-image — opening hero section with "15 Years of Craftsmanship" headline. Then: SectionAsymmetricSplit with owner story left (John Caruso's journey), image right. Values section with 4 values (craftsmanship, integrity, local roots, guaranteed quality) in a 2x2 grid using card-standard. Team/approach section. Max-w-6xl.
- **Animation:** fade-up entrance, slide-left on story section.
- **Anti-pattern:** Do NOT use "About Us" as the heading — use something compelling. Do NOT mention owner name EXCEPT on this page.
- **Responsive:** Mobile: stacked. Desktop: asymmetric split (7/5 ratio).
- **Acceptance:** Owner name appears. Story section with image. Values grid. Proper page metadata.

### Task 13: Contact Page
- **Component:** `src/app/contact/page.tsx`
- **Layout:** Map-split — Google Maps embed taking top half or left split. Contact form below/right: name, email, phone, project type dropdown, message. Business info sidebar: phone, email, address, hours. "Free On-Site Estimate" prominent. Max-w-6xl.
- **Animation:** fade-up entrance.
- **Anti-pattern:** Do NOT hide the phone number. Do NOT make the form too long. Do NOT skip the Google Maps embed.
- **Responsive:** Mobile: map on top, form below, info at bottom. Desktop: map left (50%), form + info right (50%).
- **Acceptance:** Google Maps embedded. Form fields present (no backend needed — just form UI). Phone and email clickable. Hours listed. "Free estimate" prominent. Proper page metadata.

---

## Phase 7 Tasks (SEO & Legal)

### Task 14: SEO Infrastructure
- **Components:** `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/opengraph-image.tsx`, `public/llms.txt`
- **Layout:** N/A — metadata files.
- **Animation:** N/A.
- **Anti-pattern:** Do NOT forget to include /services, /about, /contact in sitemap. Do NOT use placeholder hex values in OG image.
- **Responsive:** N/A.
- **Acceptance:** robots.txt allows all bots, references sitemap. Sitemap includes all 6 pages. OG image renders with quarry palette (stone brown + gold). llms.txt updated with business info.

### Task 15: Privacy Policy + Terms
- **Components:** `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`
- **Layout:** SectionEditorial — narrow container (max-w-3xl), prose styling. Business name filled in. PIPEDA-compliant privacy policy.
- **Animation:** none.
- **Anti-pattern:** Do NOT use placeholder business names. Fill in "Johns Interlocking" throughout.
- **Responsive:** Single column, readable at all widths.
- **Acceptance:** Business name appears throughout. PIPEDA reference in privacy. Ontario jurisdiction in terms. Links work from footer.

---

## Anti-Sameness Self-Review

| Check | Status |
|-------|--------|
| Archetype not in last 3 builds | PASS — quarry-face-geometric-earth is new |
| Hero concept not in last 2 | PASS — angular-interlocking-blocks is new |
| Palette family not same as last build | PASS — earth (last was cool) |
| Section order differs from last 3 | PASS — hero→gallery→services→process→stats→testimonials→cta is unique |
| Heading font not in last 3 | PASS — Oswald (last 3: Plus Jakarta Sans, IBM Plex Sans, Playfair Display) |
| Signature moves unique | PASS — quarry-block, chisel-cut, stone-slab all new |
| At least 5 distinct layouts across 7 sections | PASS — FullBleed, Masonry, QuarryBlock, Zigzag, StatsBar, OffsetGrid, FullBleed |
| At least 3 section-bg variants | PASS — surface-1, quarry, dark-stone |
| At least 2 section density levels | PASS — spacious, standard, compact |
| Inner page layouts differ from last 3 builds | PASS — showcase-grid, story-image, map-split |

## Prompt Tier Breakdown
- **Tier 1 (max 250 lines):** Tasks 1, 2, 3 — Header, Footer, Reveal (3 tasks)
- **Tier 2 (max 500 lines):** Tasks 4-10, 14, 15 — Homepage sections + SEO + Legal (9 tasks)
- **Tier 3 (max 650 lines):** Tasks 11, 12, 13 — Inner pages (3 tasks)
- **Total:** 15 tasks across 4 phases
