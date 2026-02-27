# Research Summary: Café Aurora

**Domain:** Premium café website (React/Vite, static)
**Researched:** 2026-02-27
**Overall confidence:** HIGH (design doc is fully specified; stack mirrors existing workspace patterns)

## Executive Summary

Café Aurora is a well-spec'd premium café website with a strong design document covering every visual and UX decision. The domain is well-understood — a static marketing/information site with scroll-based sections, high-quality photography, and a quiet luxury motion aesthetic.

The stack decision is straightforward: React 19 + Vite + Tailwind v4 + Lenis mirrors the existing `hotel-gpt` and `cafe-gem` patterns in this workspace, reducing context-switching. Framer Motion handles the scroll-reveal animation spec precisely. No backend needed for v1 — contact form via FormSubmit.io.

The most critical risk is aesthetic drift: any motion or layout that breaks the quiet luxury constraints (auto-scroll, bounce, heavy parallax, loud gradients) immediately undermines the brand. All values must be locked to the spec from Phase 1.

Performance is the second risk. High-quality photography is central to the design, making image optimization (WebP, srcset, lazy load) non-negotiable for the Lighthouse 90+ target.

## Key Findings

**Stack:** React 19 + Vite + Tailwind v4 + Lenis + Framer Motion — matches existing workspace
**Architecture:** Single-page scroll with `FadeIn` wrapper component for all reveals
**Critical pitfall:** Any animation outside spec values destroys the quiet luxury feel instantly

## Implications for Roadmap

Based on research, suggested phase structure:

1. **Foundation & Atmosphere** — Navbar + Hero + Coffee Story + design system tokens
   - Addresses: NAV-01, HERO-01, COFFEE-01
   - First impression must land perfectly

2. **Discovery & Conversion** — Menu Preview + Featured Items + Testimonials
   - Addresses: MENU-01, FEAT-01, TEST-01
   - Core conversion path from atmosphere to decision

3. **Utility & Engagement** — Gallery + Visit Us + Special Events + Contact + Footer
   - Addresses: GAL-01, VISIT-01, EVENTS-01, CONTACT-01, FOOT-01
   - Practical utility sections + engagement

**Phase ordering rationale:**
- Navbar + Hero must exist before any other section (wrapper dependency)
- Discovery sections assume atmosphere is established
- Utility sections are self-contained and can be added last

**Research flags for phases:**
- Phase 1: Image optimization strategy must be decided upfront (hero WebP)
- Phase 2: Testimonials pagination — keep manual, never add auto-advance
- Phase 3: Contact form backend — use FormSubmit.io, decide before building

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Mirrors existing workspace; design doc specifies tech |
| Features | HIGH | design.md fully specifies all 11 sections |
| Architecture | HIGH | Standard React SPA pattern |
| Pitfalls | HIGH | Animation spec is strict; image perf is concrete Lighthouse risk |

## Gaps to Address

- Image assets not yet created — will need generated/sourced hero + gallery images
- Newsletter subscribe form — FormSubmit or Mailchimp embed decision needed in Phase 3
- Whether to use React Router for full-menu/gallery pages or keep single-page
