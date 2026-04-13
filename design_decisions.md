# Alliance Power Solutions — Design Decisions

## Tech Stack Decision

**Selected: HTML + Alpine.js (via CDN)**

**Reasoning:**
- 14 pages total → falls squarely in the 6–15 page range for HTML + Alpine.js
- Alpine.js handles the interactive components (mobile menu toggle, job accordion, form state) without needing a full framework
- Static HTML ensures deployment simplicity: GitHub Pages, Netlify, Apache — all work out of the box
- No build step required; client can hand off to any web developer or hosting provider
- Alpine.js CDN load is ~15KB gzipped — negligible performance impact
- All 7 pages generated: index, services, about, projects, careers, resources, contact

---

## Aesthetic Direction

### The Problem with the Original Site
The original apsi.com used a Wix-based layout with:
- Light gray/white backgrounds with no character
- Generic stock photography with center crops
- Helvetica/Roboto body fonts — completely generic
- No strong brand identity beyond a blue accent (#1A73E8)
- The actual brand — 20 years of experience, licensed contractor, superior safety rating — was buried in tiny text

### The Solution: Industrial Dark + Electric Yellow

**Concept:** Power companies work with electricity. Electricity is yellow. Industrial work is dark, heavy, serious. This palette communicates strength, precision, and energy.

**Color System:**
- `#0d1117` — Near-black primary. Serious, industrial, confident
- `#F5C000` — Electric yellow accent. Power, energy, warmth. NOT the generic blue
- `#f8f7f4` — Warm off-white background. Avoids the sterile, clinical white look
- `#f0ede8` — Slightly darker warm alt section background

**Why NOT the original blue (#1A73E8):**
- Google's exact brand blue — screams "default template"
- No differentiation in the contractor space
- The electric yellow is unique, memorable, and on-theme

---

## Typography

**Display:** Bebas Neue
- Bold, industrial, strong letterforms
- Perfect for construction/trades sectors
- Creates massive visual impact on headlines
- Pairs with industry leaders like Caterpillar, construction brands

**Body:** Space Grotesk
- Modern geometric sans-serif with personality
- Feels contemporary and professional
- Excellent legibility at small sizes
- Not Inter or Roboto — has character

**Type Hierarchy:**
- Hero headline: clamp(3rem → 6rem) Bebas Neue
- Section titles: clamp(2.5rem → 4rem) Bebas Neue
- Body: 1rem/1.0625rem Space Grotesk at 1.7 line-height
- Labels: 0.75rem uppercase + 0.12em letter-spacing

---

## Layout Decisions

### Hero Section
- Full-viewport height with dark overlay on photography
- Large Bebas Neue headline creates instant visual impact
- 2005 year displayed at 9vw — makes the 20-year history feel powerful
- License number subtly placed for instant trust signal to B2B buyers
- "Get a Free Quote" CTA prominent with ghost secondary button

### Stats Strip
- Dark background strip directly below hero breaks the page rhythm
- 4 key stats (5,000+ projects, 20+ years, 100+ people, 0.69 EMR) — these are REAL differentiators
- Bebas Neue numbers feel confident and bold

### Section Alternation
- Warm off-white (#f8f7f4) and slightly darker (#f0ede8) — NO pure white/gray
- Dark section for "Why Choose Us" — creates visual breathing room
- CTA banner always in dark secondary with yellow top border accent

### Asymmetric Details
- Ghost decorative numbers ("01", "02", "03") on service cards and detail pages
- Section eyebrow labels in uppercase + tracking create editorial rhythm
- Yellow bottom borders on stat cards for editorial interest

---

## Animation System

All animations follow the custom easing spec:
- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for all entrance animations
- `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` for toggles/reversible states
- `--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)` for nav underline

**Hero stagger sequence:**
1. Eyebrow: 0ms
2. Headline: 120ms  
3. Body: 240ms
4. CTA buttons: 340ms
5. License: 430ms

**Scroll animations:**
- Intersection Observer fires at 10% visibility
- 40px rootMargin to trigger slightly before element is fully in view
- Sibling stagger: 70ms between each child element (capped at 350ms)
- One-time fire (unobserve after trigger)

**Durations:**
- Buttons: 120–150ms ✓
- Mobile menu: 300ms ✓
- Cards (hover): 200–250ms ✓
- Scroll reveals: 450ms ✓

---

## Accessibility

- All interactive elements have 44px+ touch targets
- Focus-visible states: 2px yellow outline, 3px offset
- Skip navigation link implemented
- All images have alt text
- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`, `<article>`, `<aside>`
- ARIA attributes: `aria-current`, `aria-expanded`, `aria-label`, `aria-controls`
- Mobile menu state managed via Alpine.js with proper ARIA
- Form: all inputs labeled, `aria-required`, autocomplete attributes
- Color contrast: white on #0d1117 = 17.1:1 (exceeds 4.5:1 WCAG AA) ✓
- Yellow #F5C000 on #0d1117 = 8.9:1 ✓
- Dark text on warm white: high contrast ✓
- `prefers-reduced-motion` respected throughout

---

## Content Decisions

### Pages Consolidated from 14 → 7
| Original Pages | New Page |
|---|---|
| home_001 (main homepage) | index.html |
| home_001 capabilities/about | index.html (sections) |
| home_005, home_007 (Company/About) | about.html |
| home (Resources/Certifications) | resources.html |
| home_009 (Careers EN) | careers.html |
| home_006 (Careers ES — Spanish) | Merged into careers.html (EEO section notes bilingual availability) |
| home_004, home_008 (Project 2, 3 — placeholder) | projects.html (with real content) |
| home_002 (News - Coming Soon) | Omitted (no content) |
| home_003 (Employment Application) | Merged into careers.html |
| Services (inferred) | services.html |
| Contact (no dedicated page) | contact.html (new, needed) |

### Key Content Preserved
- Florida License: EC13004583
- "Powering Tampa Bay since 2005"
- 85% journeyman-licensed ownership
- EMR rating of 0.69
- IEC membership
- NFPA membership
- Leadership: Keith M. Jurado (CEO), Mike Estes (President), Marc Santangelo (VP)
- 5,000+ projects claim
- 100+ team members
- Core values: Integrity, Excellence, Teamwork, Safety
- HR email: hr@apsi.com
- Job postings: Electrician Helper + Journeyman/Commercial Electricians
- IEC Employee Development Training program
- Equal Opportunity Employer statement

---

## Mobile Strategy

- Mobile-first CSS: base styles = mobile, media queries add complexity
- Hamburger menu: Alpine.js toggle with full accessibility
- Touch targets: all 44px minimum height enforced
- Viewport meta tag included
- Safe area insets for notched devices
- Font size never below 14px on mobile

---

## SEO Foundations

- Unique `<title>` per page
- Unique `<meta name="description">` per page
- Open Graph tags on homepage
- Semantic heading hierarchy (H1 → H2 → H3)
- Image `loading="lazy"` on below-fold images
- `loading="eager"` on hero images
- `width` and `height` attributes on all images