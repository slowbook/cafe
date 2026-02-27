Café Aurora — Design Specification

A premium café website with refined minimalism, editorial layout, and atmosphere-first UX.

Brand tone: warm, minimal, sensory, carefully crafted.

Target user: coffee & food lovers, locals & visitors, value clarity and aesthetic.

Personality: calm, tactile, editorial.
Not loud. Not excessive. Not overly “Instagramy.”

🧭 GLOBAL DESIGN PRINCIPLES
Mood

• quiet luxury
• sensory focus
• editorial calm
• minimal fuss

Core Goals

✔ Show atmosphere before products
✔ Lead users to menu & reservations
✔ Emphasize quality ingredients
✔ Slow, intentional motion
✔ Prioritize readability & accessibility

Excluded

❌ loud gradients
❌ heavy shadows
❌ flashy transitions
❌ busy layouts

🎨 GLOBAL DESIGN SYSTEM
Color Palette
:root {
  --color-bg: #FAF9F7;
  --color-bg-soft: #F2F1EE;
  --color-surface: #FFFFFF;

  --color-accent: #C8A97E;
  --color-accent-hover: #D9B78E;

  --color-text-primary: #1A1A18;
  --color-text-secondary: #4A4A48;
  --color-text-muted: #7A7A78;

  --color-border-subtle: rgba(26,26,24,0.08);
}

Backgrounds are light cream — warm not stark white.
Accent gold is tactile and calm.

🅰️ TYPOGRAPHY
Headings

Font: Playfair Display
Weight: 500–600
Letter spacing: -0.02em
Line height: 1.15
Color: var(--color-text-primary)

Body

Font: Inter
Weight: 300–400
Size: 16px
Line height: 1.6
Color: var(--color-text-secondary)

Buttons

Font: Inter
Uppercase
Letter spacing: 0.12em

📐 LAYOUT & SPACING
Max container width: 1280px
Page max width: 1440px
Centered layout

Padding:
Desktop: 96px
Tablet: 48px
Mobile: 24px

Section spacing:
Desktop: 120px
Tablet: 80px
Mobile: 60px
🏠 WEBSITE STRUCTURE
1️⃣ NAVIGATION

Desktop
• Logo left
• Links center
• CTA right

Nav Links
Home | Menu | Coffee | Bakery | Visit | Gallery | Contact

CTA Button
Reserve / Order Online

Style
Font size: 14px
Color: var(--color-text-secondary)
Hover: var(--color-accent)

Behavior
• Transparent on load on top
• Soft cream backdrop after scroll
• Slight bottom border on scroll

Motion: fade + translateY 4px on reveal

2️⃣ HERO SECTION

Full-viewport showstopper

• Tall, editorial still (or very slow motion) video/image
• Vibe: early morning light, steam rising from espresso, texture of wood / marble

Overlay
Soft cream gradient at bottom (opacity ~30%)

Typography
Title (Serif): “Where Craft Meets Calm.”
Subtitle (Inter): “Slow mornings. Perfect cups. Warm moments.”
CTA: “Explore Menu” → “Reserve a Table”

Animation
Fade-in text → slight translateY

3️⃣ COFFEE STORY SECTION

Split layout
Left — headline + copy
Right — large tactile image

Content:
• “Our beans are single origin…”
• Minimal, sensory phrases.

Layout alternate on second row.

Spacing generous.

Keep text left aligned.

No decorative elements.

4️⃣ MENU PREVIEW

Title: “Our Menu”

Grid
Desktop: 3 columns
Tablet: 2
Mobile: 1

Card
Surface background white
Border subtle
Radius 12px
Image on top (4:3)

Content
Dish/Coffee name
Short description
Price

Hover
Image scale 1.05
Card elevates softly (0.8s ease)

Focus on high-quality photography

5️⃣ FEATURED ITEMS (Editorial)

Full-bleed rows
Large images + text overlay

E.g.,
• “Espresso Classics”
• “Seasonal Specials”

Text centered, simple serif.

Overlay: gentle dark transparent layer.

6️⃣ VISIT US (Location + Hours)

Two column
Left: Map embed
Right: Hours & details

Use minimal form icons
Open house hours
Call to Action: “Get Directions”

7️⃣ GALLERY

Masonry grid
Spacing: 24px
Border-radius: 8px

Image tap → Lightbox

Lightbox style
Background: var(--color-bg-soft)
Fade transition

8️⃣ TESTIMONIALS

Card
Surface background
Soft border
Padding 40px
User name + short line
Gold star icons

Centered alignment

No auto scroll unless subtle manual pagination

9️⃣ SPECIAL EVENTS (Optional)

Editorial row
Large images + minimal text
Theme: “Brewing Workshops” / “Afternoon Pairings”

CTA: “Learn More”

🔟 CONTACT

Two column
Left: Contact details
Right: Form

Form style
• Transparent fields
• Subtle bottom border
• On focus: gold underline

Fields:
Name | Email | Message

Button:
Outlined gold

🦶 FOOTER

Four columns
Logo
Quick links
Hours / Address
Newsletter

Typography small, muted

Generous spacing

Minimal icons only

🌀 MOTION SYSTEM (Refined)

System rules
• Restraint
• Slow ease
• Minimal movement

Primary reveal
Fade + translateY 24px
Duration: 0.6s
Easing: cubic-bezier(.16,1,.3,1)

Hover
Soft color fade, subtle scale (max 1.04)

No bounce. No shutter. No large parallax.

Luxury = calm motion.

📷 MEDIA GUIDELINES
Photography Style

• Natural light
• Minimal staging
• Shallow depth
• Neutral palette
• Retro-film softness

Video (optional)

• Slow motion espresso pull
• Steam rising, hands at work
• Ambient café surroundings
• < 8-12s, loopable

📦 PERFORMANCE + WEB TECH

• semantic HTML5
• responsive images with srcset & sizes
• lazy load all below-the-fold
• smooth scroll native
• intersection observer reveals
• CSS grid & flexbox
• Lighthouse target: 90+

🧠 UX PRINCIPLES
Clarity First

Users should immediately understand:
• What we serve
• Where we are
• How to order/reserve

Calm Hierarchy

• one primary CTA per section
• no competing animations

Sensory Focus

• Food imagery speaks louder than text
• Keep text concise + intentional

Intentional Pace

• White space as luxury
• No clutter

✍️ SAMPLE DUMMY CONTENT
Hero Taglines

• “Where Craft Meets Calm.”
• “Slow Mornings. Perfect Cups.”
• “Warm Moments. Perfectly Poured.”

Section Headlines

• “Our Coffee”
• “Seasonal Menu”
• “Visit Us”
• “Moments Worth Remembering”

Menu Item Names

• “Single Origin Espresso — $4.80”
• “Cappuccino — $5.20”
• “House-Made Almond Croissant — $6.50”
• “Matcha Latte — $5.80”

READY-TO-USE GENERATIVE PROMPTS
Hero Image
Ultra-realistic editorial café interior, morning light, slow steam rising from espresso, warm neutral palette, minimalist tables, shallow DOF, cinematic interior photography
Coffee Item Card
Minimal espresso cup, wooden table, soft natural light, neutral background, editorial coffee photography
Bakery Shot
Artisan bakery goods styled editorially, warm natural light, shallow depth, high detail, neutral background
FINAL TONE

A café site that feels:

✔ intentional
✔ calm
✔ editorial
✔ sensory
✔ premium without brash luxury

Less noise.
More gaze.
More presence.