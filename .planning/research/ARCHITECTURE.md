# Architecture Patterns

**Domain:** Premium café website (React/Vite, static)
**Researched:** 2026-02-27

## Recommended Architecture

Single-page application with optional multi-page routing for heavy sub-pages (full menu, gallery). All sections are scroll-based on the Home page; separate routes only if content is substantial.

```
cafe gpt/
├── src/
│   ├── App.jsx               # Lenis init + layout shell
│   ├── index.css             # Design tokens (CSS vars) + global resets
│   ├── components/
│   │   ├── Navbar.jsx        # Scroll-aware, glass on scroll
│   │   ├── Hero.jsx          # Full-viewport editorial image/video
│   │   ├── CoffeeStory.jsx   # Editorial split (alternating rows)
│   │   ├── MenuPreview.jsx   # 3-col card grid
│   │   ├── FeaturedItems.jsx # Full-bleed editorial rows
│   │   ├── VisitUs.jsx       # Map embed + hours
│   │   ├── Gallery.jsx       # Masonry + lightbox
│   │   ├── Testimonials.jsx  # Manual-pagination cards
│   │   ├── SpecialEvents.jsx # Editorial row (optional)
│   │   ├── Contact.jsx       # Two-col form
│   │   ├── Footer.jsx        # 4-col footer
│   │   └── FadeIn.jsx        # Reusable scroll-reveal wrapper
│   └── main.jsx
├── public/
│   └── images/               # Hero, gallery, menu card images
└── index.html
```

### Component Boundaries

| Component | Responsibility | Communicates With |
|-----------|---------------|-------------------|
| `App.jsx` | Lenis init, section ordering | All sections |
| `Navbar.jsx` | Navigation, scroll state | Window scroll |
| `FadeIn.jsx` | Intersection Observer wrapper | Wraps any section |
| `Gallery.jsx` | Masonry layout + lightbox trigger | Lightbox library |
| `Testimonials.jsx` | Manual pagination state | Self-contained |
| `Contact.jsx` | Form state, submit handler | FormSubmit or mailto |

### Data Flow

```
Static assets (images) → public/images/
Component props → Hardcoded content arrays (menu items, testimonials, events)
Form submit → FormSubmit.io (no backend) or mailto: fallback
Scroll position → Navbar (window scroll event) + FadeIn (IntersectionObserver)
```

## Patterns to Follow

### Pattern 1: FadeIn Wrapper
**What:** Wraps any section child with Framer Motion `whileInView`
**When:** Every section below the Hero
```jsx
<FadeIn>
  <MenuPreview />
</FadeIn>
```

### Pattern 2: CSS Custom Properties for Design Tokens
**What:** All colours/spacing in `:root` CSS vars, never hardcoded
**When:** Always
```css
:root {
  --color-accent: #C8A97E;
  --spacing-section: 120px;
}
```

## Anti-Patterns to Avoid

### Anti-Pattern 1: Inline styles for design values
**Why bad:** Can't update from one place; contradicts design system
**Instead:** CSS custom properties + Tailwind tokens

### Anti-Pattern 2: Auto-playing or auto-advancing carousels
**Why bad:** Spec explicitly bans auto-scroll; contradicts UX principle
**Instead:** Manual pagination only (prev/next buttons)

### Anti-Pattern 3: Heavy image imports
**Why bad:** Bundle bloat; kills Lighthouse score
**Instead:** All images in `public/`, served as static assets with lazy loading

## Sources

- Existing vibe workspace conventions (hotel-gpt, cafe-gem)
- design.md layout + performance spec
