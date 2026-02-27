# Requirements: Café Aurora

**Project:** Café Aurora
**Version:** v1
**Date:** 2026-02-27

## v1 Requirements

### NAV — Navigation
- [ ] **NAV-01**: User sees a navbar with logo left, links center, and a Reserve/Order CTA right that becomes a glass backdrop on scroll

### HERO — Hero Section
- [ ] **HERO-01**: User lands on a full-viewport editorial image/video hero with headline "Where Craft Meets Calm.", subtitle, and two CTAs (Explore Menu, Reserve a Table) that fade in with a subtle translateY

### COFFEE — Coffee Story
- [ ] **COFFEE-01**: User reads the brand coffee story in alternating editorial split rows (headline + copy left, large image right, then reversed) with generous spacing and no decorative elements

### MENU — Menu Preview
- [ ] **MENU-01**: User browses a responsive 3-column (tablet 2-col, mobile 1-col) card grid of menu items — each card shows a 4:3 image, name, short description, and price, with a soft image-scale and card-elevate on hover

### FEAT — Featured Items
- [ ] **FEAT-01**: User sees full-bleed editorial rows (e.g., "Espresso Classics", "Seasonal Specials") with a large background image, centered serif text, and a gentle dark transparent overlay

### GAL — Gallery
- [ ] **GAL-01**: User browses a masonry image grid (24px gap, 8px radius) and clicks any image to open a lightbox with a fade transition on a soft cream background

### TEST — Testimonials
- [ ] **TEST-01**: User reads guest testimonials presented as cards (40px padding, soft border, gold stars, name) with manual prev/next pagination — no auto-scroll

### VISIT — Visit Us
- [ ] **VISIT-01**: User finds the café via a two-column layout: map embed left, hours + address + call details right, with a "Get Directions" CTA

### EVENTS — Special Events
- [ ] **EVENTS-01**: User discovers special events (Brewing Workshops, Afternoon Pairings) through an editorial row layout with large images, minimal text, and a "Learn More" CTA

### CONTACT — Contact
- [ ] **CONTACT-01**: User sends a message through a two-column contact section — left shows contact details, right is a form with transparent fields, subtle bottom borders, gold focus underline, and an outlined gold submit button

### FOOT — Footer
- [ ] **FOOT-01**: User finds quick links, hours/address, and a newsletter subscribe field in a 4-column footer with muted small typography and minimal icons

### MOTION — Motion System
- [ ] **MOTION-01**: All sections below the hero reveal via `opacity: 0 → 1` + `translateY: 24px → 0` over `0.6s` with `cubic-bezier(.16,1,.3,1)` easing on scroll; hover effects max `scale(1.04)`, no bounce, no auto-scroll anywhere

### PERF — Performance
- [ ] **PERF-01**: Site achieves Lighthouse 90+ on Performance — hero image is WebP with explicit dimensions, all below-fold images are lazy-loaded with `srcset` + `sizes`

## v2 Requirements (Deferred)

- Online ordering integration (third-party link only in v1)
- User accounts / loyalty program
- CMS for menu/gallery content updates
- Full menu page with filtering
- Full gallery page (standalone route)

## Out of Scope

- Backend / database — purely static, form via FormSubmit.io
- Auto-playing carousels — conflicts with brand UX principle
- Heavy parallax / bounce animations — spec explicitly excludes
- Masonry with JS-based reflow — CSS column-count with aspect ratios

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| NAV-01 | Phase 1 | Pending |
| HERO-01 | Phase 1 | Pending |
| COFFEE-01 | Phase 1 | Pending |
| MOTION-01 | Phase 1 | Pending |
| MENU-01 | Phase 2 | Pending |
| FEAT-01 | Phase 2 | Pending |
| TEST-01 | Phase 2 | Pending |
| GAL-01 | Phase 3 | Pending |
| VISIT-01 | Phase 3 | Pending |
| EVENTS-01 | Phase 3 | Pending |
| CONTACT-01 | Phase 3 | Pending |
| FOOT-01 | Phase 3 | Pending |
| PERF-01 | Phase 3 | Pending |
