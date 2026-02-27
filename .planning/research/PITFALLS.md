# Domain Pitfalls

**Domain:** Premium café/restaurant website
**Researched:** 2026-02-27

## Critical Pitfalls

### Pitfall 1: Breaking the quiet luxury aesthetic with aggressive animation
**What goes wrong:** Motion that exceeds spec (bouncy spring, large parallax, auto-carousel) immediately signals "template" not "premium brand"
**Why it happens:** Default animation library presets are energetic (spring, bounce)
**Consequences:** Brand perception tanks; site feels cheap despite good design
**Prevention:** Lock every animation value to spec — `duration: 0.6s`, `ease: cubic-bezier(.16,1,.3,1)`, max `translateY: 24px`, max scale `1.04`
**Detection:** Any animation > 1 second, any bounce effect, any auto-scroll

### Pitfall 2: Lighthouse performance score < 90 from unoptimized images
**What goes wrong:** High-res hero and gallery images aren't compressed/lazy-loaded → LCP tanks
**Why it happens:** Design calls for high-quality photography but raw JPEGs are huge
**Consequences:** 70–80 Lighthouse score; slow mobile experience
**Prevention:** WebP format, `srcset` + `sizes`, lazy load everything below fold, explicit `width`/`height` on images
**Detection:** Lighthouse audit, LCP > 2.5s

## Moderate Pitfalls

### Pitfall 1: Lenis + React strict-mode double-init
**What goes wrong:** Lenis initializes twice in React 19 dev mode (StrictMode double-invokes effects)
**Prevention:** Initialize Lenis in `main.jsx` outside React, or use cleanup in `useEffect`

### Pitfall 2: Masonry layout without a library causes layout shift
**What goes wrong:** CSS-only masonry (`column-count`) reflows on image load
**Prevention:** Use CSS `column-count` with explicit image aspect ratios, OR use `grid-auto-rows: masonry` where supported, with fallback

### Pitfall 3: Map embed CORS/privacy issues
**What goes wrong:** Google Maps iframe blocked by browsers if user has strict privacy settings
**Prevention:** Provide a fallback "Get Directions" link alongside the map embed. Don't rely solely on the embed.

### Pitfall 4: Contact form with no backend
**What goes wrong:** Forms need somewhere to submit — missing this blocks Phase 3
**Prevention:** Use FormSubmit.io (free, no backend) or `mailto:` fallback — decide in Phase 1

## Minor Pitfalls

### Pitfall 1: Playfair Display not loading before paint
**What goes wrong:** FOUT (Flash of Unstyled Text) on headings
**Prevention:** `<link rel="preconnect" href="https://fonts.googleapis.com">` + `font-display: swap`

### Pitfall 2: Tailwind v4 `@import "tailwindcss"` vs v3 config
**What goes wrong:** v4 uses CSS-first config; v3 patterns break
**Prevention:** Use Tailwind v4 from the start (matches hotel-gpt pattern in this workspace)

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation |
|-------------|---------------|------------|
| Hero section | Hero image LCP | WebP, explicit dimensions, `loading="eager"` on hero only |
| Gallery | Masonry layout shift | Explicit aspect ratios on images |
| Motion system | Breaking quiet luxury | Lock all values to spec before first commit |
| Contact form | No backend | Choose FormSubmit.io upfront |
