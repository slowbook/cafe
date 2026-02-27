# Technology Stack

**Project:** Café Aurora
**Researched:** 2026-02-27

## Recommended Stack

### Core Framework

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| React | 19 | UI component library | Component reuse (Navbar, Cards, Gallery, Form) across 11 sections; ecosystem maturity |
| Vite | 6+ | Build tool & dev server | Near-instant HMR, native ESM, minimal config |
| Tailwind CSS | v4 | Utility styling | Design tokens map directly to CSS vars; purge keeps bundle lean |

### Animation & Scroll

| Library | Version | Purpose | Why |
|---------|---------|---------|-----|
| Lenis | 1.x | Smooth scroll | Lightweight, Framer-compatible, matches design spec's "intentional pace" |
| Framer Motion | 12.x | Scroll-reveal animations | Intersection-observer fade+translateY exactly as spec requires; declarative API |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| yet-another-react-lightbox | 3.x | Gallery lightbox | Spec requires lightbox on gallery tap; this is the standard React solution |
| lucide-react | latest | Minimal icons | Footer + Visit Us icons; matches "minimal icons only" requirement |

### Performance

| Technique | Approach |
|-----------|---------|
| Images | `srcset` + `sizes`, WebP format, lazy load below fold |
| Fonts | Google Fonts with `font-display: swap`, preconnect |
| Bundle | Vite code-splitting; no unused dependencies |

## Alternatives Considered

| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| Framework | React + Vite | Vanilla HTML/CSS | Component reuse across 11 sections justifies React; maintainability |
| CSS | Tailwind v4 | Vanilla CSS | Tailwind tokens map precisely to design system variables |
| Scroll | Lenis | Native scroll-behavior | Lenis provides consistent cross-browser smooth scroll like other vibe projects |

## Sources

- React 19 official docs (react.dev)
- Existing vibe workspace convention (hotel-gpt, portfolio-gemini use same stack)
