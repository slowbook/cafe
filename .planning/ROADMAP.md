# Roadmap: Café Aurora

## Overview

Building Café Aurora in three phases ordered by visitor priority: atmosphere first (what makes them stay), discovery/conversion second (what makes them order/book), utility last (practical info). Each phase delivers a complete, verifiable slice of the site.

## Phases

- [x] **Phase 1: Foundation & Atmosphere** — Scaffold the project, establish the design system, and build the first-impression sections (Navbar, Hero, Coffee Story, FadeIn motion system).
- [ ] **Phase 2: Discovery & Conversion** — Build the sections that move visitors from atmosphere to action (Menu Preview, Featured Items, Testimonials).
- [ ] **Phase 3: Utility & Completion** — Build all remaining sections (Gallery, Visit Us, Special Events, Contact, Footer) and hit Lighthouse 90+.

## Phase Details

### Phase 1: Foundation & Atmosphere
**Goal**: A visitor can land on the site, immediately feel the brand aesthetic, and be carried through the first emotional narrative of Café Aurora.
**Depends on**: Nothing
**Requirements**: NAV-01, HERO-01, COFFEE-01, MOTION-01
**Success Criteria**:
  1. The Navbar renders correctly — transparent on load, glass blur on scroll, Reserve/Order CTA visible.
  2. The Hero section fills the full viewport with editorial imagery and displays headline, subtitle, and two CTAs with a fade-in entrance.
  3. The Coffee Story section renders two alternating editorial split rows with image and copy.
  4. All scroll-reveal animations use exactly: `translateY 24px`, `opacity 0→1`, `0.6s`, `cubic-bezier(.16,1,.3,1)` — no deviation.
  5. The design token system (CSS vars: colors, spacing, typography) is live and all components reference it.
**Plans**: 1 plan

Plans:
- [ ] 01-01: Scaffold React/Vite project, implement design tokens, build Navbar + Hero + CoffeeStory + FadeIn.

### Phase 2: Discovery & Conversion
**Goal**: A visitor can browse the menu, feel the brand's editorial curation through Featured Items, and read social proof from Testimonials before deciding to visit or order.
**Depends on**: Phase 1
**Requirements**: MENU-01, FEAT-01, TEST-01
**Success Criteria**:
  1. The Menu Preview shows a grid of cards — 3 columns desktop, 2 tablet, 1 mobile — each with image (4:3), name, description, and price. Image scales to 1.05 on hover; card softly elevates.
  2. Featured Items renders at least two full-bleed editorial rows with a centered serif title and dark overlay. No text competes with the image.
  3. Testimonials shows at least 3 cards with stars, quote, and name. Manual prev/next buttons work. No auto-scroll exists anywhere on the page.
**Plans**: 1 plan

Plans:
- [ ] 02-01: Build MenuPreview, FeaturedItems, and Testimonials components.

### Phase 3: Utility & Completion
**Goal**: A visitor can find the café, explore the gallery, reach out, discover events, and navigate the full site — and the page scores 90+ on Lighthouse Performance.
**Depends on**: Phase 2
**Requirements**: GAL-01, VISIT-01, EVENTS-01, CONTACT-01, FOOT-01, PERF-01
**Success Criteria**:
  1. Gallery renders a masonry grid. Clicking any image opens a lightbox with a fade transition on a `#F2F1EE` background.
  2. Visit Us shows the Google Maps embed alongside opening hours, address, and phone, with a "Get Directions" link that works if the embed is blocked.
  3. Special Events renders an editorial row with at least two events and visible "Learn More" CTAs.
  4. Contact form renders with bottom-border transparent fields, gold underline on focus, and sends successfully via FormSubmit.io.
  5. Footer shows all four columns (logo/tagline, quick links, hours/address, newsletter input) with muted small type.
  6. Lighthouse Performance score is ≥ 90 — hero image is WebP, all below-fold images are lazy-loaded.
**Plans**: 1 plan

Plans:
- [ ] 03-01: Build Gallery, VisitUs, SpecialEvents, Contact, Footer; optimize images for Lighthouse 90+.

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation & Atmosphere | 1/1 | ✅ Complete | 2026-02-27 |
| 2. Discovery & Conversion | 0/1 | Not started | - |
| 3. Utility & Completion | 0/1 | Not started | - |
