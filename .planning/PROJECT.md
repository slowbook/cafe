# Café Aurora

## What This Is

A premium café website for Café Aurora — a warm, editorial, atmosphere-first online presence. The site leads visitors through the café's sensory world before directing them to the menu and reservations.

## Core Value

Show the atmosphere and craft of Café Aurora in a way that makes visitors feel the warmth of the space before they ever walk in — then gently guide them to the menu and reservation.

## Aesthetics & Design System

- **Background:** Warm cream (`#FAF9F7`) — not stark white
- **Accent:** Tactile gold (`#C8A97E`)
- **Text:** Dark charcoal primary (`#1A1A18`) / muted secondary (`#4A4A48`, `#7A7A78`)
- **Headings:** Playfair Display (500–600 weight, tight letter-spacing)
- **Body:** Inter (300–400 weight, generous line-height)
- **Motion:** Slow, restrained — fade + `translateY 24px`, `0.6s`, `cubic-bezier(.16,1,.3,1)`. No bounce, no parallax.
- **Mood:** Quiet luxury. Editorial calm. Sensory focus. Minimal fuss.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Navbar with scroll-aware glass effect and Reserve/Order CTA
- [ ] Hero section — full-viewport editorial image/video with text overlay
- [ ] Coffee Story section — editorial split layout (image + copy, alternating rows)
- [ ] Menu Preview — 3-column responsive card grid with hover effects
- [ ] Featured Items — full-bleed editorial rows (Espresso Classics, Seasonal Specials)
- [ ] Visit Us section — map embed + hours/details two-column layout
- [ ] Gallery — masonry grid with lightbox on click
- [ ] Testimonials — manual-pagination card carousel
- [ ] Special Events section (editorial, optional phase)
- [ ] Contact section — two-column with transparent-field gold-underline form
- [ ] Footer — four-column (logo, links, hours, newsletter)

### Out of Scope

- Backend/CMS — purely static front-end for v1
- Online ordering system — link to third-party, no custom implementation
- User accounts / loyalty program — post-v1
- Animations heavier than fade + translateY — conflicts with quiet luxury brand

## Context

The user has a rich, fully-specified design document (`design.md`) at `cafe gpt/design.md` covering color system, typography, layout spacing, all section specs, motion system, media guidelines, and UX principles. All implementation should reference this specification.

**Tech Stack (from design.md):** Semantic HTML5, CSS Grid/Flexbox, Intersection Observer for scroll reveals, native smooth scroll, responsive images with `srcset`, lazy loading below-fold. Lighthouse target: 90+.

Framework choice (React/Vite or vanilla) to be confirmed during planning.

## Constraints

- **Performance:** Lighthouse 90+ target. Lazy load everything below fold.
- **Responsive:** Desktop (96px padding), Tablet (48px), Mobile (24px).
- **Motion:** Never exceed `scale(1.04)` on hover. No bounce, shutter, or large parallax.
- **Accessibility:** Prioritize readability. Semantic HTML. One primary CTA per section.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Atmosphere-first layout | Brand mandate — show vibe before products | — Pending |
| Slow restrained motion only | Quiet luxury aesthetic — no flashy transitions | — Pending |
| Static front-end v1 | No backend complexity needed for single café | — Pending |

---
*Last updated: 2026-02-27 after initialization*
