# Feature Landscape

**Domain:** Premium café website
**Researched:** 2026-02-27

## Table Stakes

Features users expect from any quality café website. Missing = product feels incomplete.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Sticky/scroll-aware Navbar | Every site has it | Low | Transparent → glass on scroll per spec |
| Hero with brand image/video | Atmosphere-first brand | Medium | Full-viewport, slow editorial image |
| Menu display | Primary conversion goal | Medium | Card grid, 3-col responsive |
| Location + hours | Users need to find the café | Low | Map embed + hours column |
| Contact form | Standard utility | Low | Transparent fields, gold focus state |
| Footer with links | Standard utility | Low | 4-col: logo, links, hours, newsletter |
| Mobile responsiveness | 50%+ traffic is mobile | Medium | Padding breakpoints per spec |

## Differentiators

Features that elevate the site above a standard template.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Coffee Story editorial split | Builds brand emotion, not just info | Medium | Alternating image/text rows |
| Featured Items full-bleed rows | Cinematic, editorial feel | Medium | Full-bleed with text overlay |
| Masonry gallery + lightbox | Premium portfolio feel | Medium | yet-another-react-lightbox |
| Testimonials with manual pagination | Social proof without auto-scroll noise | Low | No auto-advance per spec |
| Special Events section | Drives repeat visits, engagement | Low | Optional, editorial row layout |
| Scroll-reveal animations | Matches quiet luxury motion system | Medium | Fade + translateY 24px, Framer Motion |
| Custom cursor | Premium agency feel | Low | Matches hotel-gpt convention |

## Anti-Features

Features to explicitly NOT build (per design spec).

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| Auto-scrolling carousel | Creates noise, contradicts calm UX | Manual pagination only |
| Heavy parallax | Spec explicitly excludes | Simple fade + translateY |
| Online ordering system | Backend complexity, out of scope v1 | Link to third-party |
| User accounts | Not needed for static café site | Post-v1 |
| Loud gradients or heavy shadows | Contradicts quiet luxury aesthetic | Subtle border + soft elevation only |

## Feature Dependencies

```
Navbar → (no deps)
Hero → (no deps)
Coffee Story → (no deps)
Menu Preview → (no deps)
Featured Items → (no deps)
Visit Us → Map embed (Google Maps iframe)
Gallery → Lightbox library
Testimonials → (no deps)
Special Events → (no deps)
Contact → Form (no backend — static mailto or FormSubmit)
Footer → (no deps)
```

## MVP Recommendation

Prioritize:
1. Navbar + Hero (first impression, atmosphere)
2. Coffee Story + Menu Preview (conversion)
3. Visit Us + Contact + Footer (utility)

Defer:
- Special Events → Phase 3 (optional, lower priority)
- Newsletter subscribe form → backend needed, defer or use Mailchimp embed
