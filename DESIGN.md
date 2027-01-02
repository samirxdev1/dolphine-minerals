# DESIGN.md: Dolphin (Quartz Sand) Website

The single source of truth for design and motion. Read it before creating or editing any UI.
Colours, fonts and pages are a proposed starting point until the client approves them.

## 1. Direction
Clean, professional, industrial B2B. Trustworthy and calm, not trendy.
The goal of every page: show product quality and get an enquiry.

Avoid: glassmorphism, neon gradients, 3D scenes, custom cursors, scroll-jacking, heavy parallax.

## 2. Colour tokens
Define these in `globals.css` under `@theme`. Never write raw hex values in components.

| Token | Value | Use |
|---|---|---|
| `--color-primary` | `#0B2A43` | Headings, footer, dark sections |
| `--color-primary-deep` | `#071D30` | Footer background |
| `--color-accent` | `#0F6FA8` | Buttons, links, active states |
| `--color-accent-hover` | `#0B5884` | Button and link hover |
| `--color-sand` | `#D8C3A0` | Decorative lines and highlights only, never text on white |
| `--color-surface` | `#F7F5F1` | Alternate section background |
| `--color-white` | `#FFFFFF` | Page background, text on dark |
| `--color-text` | `#1F2933` | Body text |
| `--color-muted` | `#526272` | Secondary text |
| `--color-border` | `#E3E0DA` | Card and input borders |

## 3. Typography
Load with `next/font`. Headings: **Space Grotesk** (600, 700). Body: **Inter** (400, 500). Accent: **Newsreader** italic (500), for about 20% of hero text: the label and the closing words of the H1.
CSS variables: `--font-heading` (Space Grotesk) and `--font-body` (Inter), `--font-accent` (Newsreader), wired through Tailwind 4 `@theme` tokens.

| Style | Desktop / Mobile | Line height |
|---|---|---|
| H1 | 56 / 36px | 1.1 |
| H2 | 40 / 28px | 1.2 |
| H3 | 24 / 20px | 1.3 |
| Body | 17 / 16px | 1.6 |
| Small | 14px | 1.5 |

Sentence case for headings. Keep body lines under 70 characters.

## 4. Layout
- Container: max width 1200px, side padding 20px mobile, 32px desktop.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px only.
- Section padding: 96px desktop, 64px mobile.
- Grid: 12 columns desktop, 1 column mobile; cards 3 / 2 / 1.
- Radius: 8px buttons and inputs, 12px cards.
- Shadow: one soft card shadow, `0 4px 20px rgb(11 42 67 / 0.08)`.
- Mobile first. Test at 360, 768, 1024, 1440px.

## 5. Components
- **Button:** `primary` (accent fill) and `secondary` (accent outline). Minimum height 44px.
- **Logo:** always the `Logo` component; `light` on dark backgrounds, `color` on white. Use the tagline only at 200px wide or more.
- **Navbar:** sticky, white; gains a border and shadow after scroll.
- **SectionHeading:** small label, H2, one supporting line.
- **ProductCard:** image, name, grade or mesh size, short line, "View details".
- **SpecTable:** scrolls sideways on mobile.
- **EnquiryForm:** name, company, phone, email, product, quantity, message.
- **Footer:** `--color-primary-deep` background under a wave divider; logo with tagline, quote button, page and application links, contact details.

Build each once and reuse it. Add a variant instead of copying a component.

## 6. Pages
Home (hero, about strip, products, applications, why us, enquiry CTA), About, Products, Applications, Contact.

## 7. Motion rules

### Which library does what
- **GSAP + ScrollTrigger:** scroll reveals, hero entrance, number counters.
- **Motion (`motion/react`):** mobile menu, accordions, presence and tap states.
- **CSS:** hover and colour transitions.

Never animate the same element with two of these.

### Motion tokens (`src/lib/motion.ts`)
| Token | Value |
|---|---|
| Fast (hover, tap) | 0.2s |
| Base (menu, accordion) | 0.35s |
| Reveal (scroll) | 0.6s |
| Stagger | 0.08s |
| Distance | 24px |
| GSAP ease | `power2.out` |
| Motion ease | `[0.22, 1, 0.36, 1]` |

### Allowed patterns
1. Fade up on section entry, once only, starting at `top 80%`.
2. Stagger for card grids.
3. Hero: heading, text, then buttons; finished within 1.2s. Home hero only: sand from the video writes the text once in about 3s; buttons still appear within 1.5s.
4. Counters for real client figures only.
5. Card hover: lift 4px, image scale 1.03.
6. Button hover, focus and press: sand pours in and fills the button (0.7s in, 0.45s out); label turns `--color-primary`. CSS only, `.btn-sand` in `globals.css`.
7. Image slider (`ImageSlider`): photos slide sideways over 0.6s every 4.5s. Pauses on hover, focus and off screen; has a pause button; no autoplay with reduced motion.
8. Home hero: silent looping video (`hero-loop.mp4`) over its poster image, with a pause button. Not played with reduced motion.
9. `Waves`: slow sand-and-water divider under the hero and above the footer. CSS only, still with reduced motion.

### Must follow
- Animate only `transform` and `opacity`.
- Respect `prefers-reduced-motion`: show content immediately with no movement.
- Content must never stay hidden if JavaScript fails.
- Use `useGSAP` with a scope so animations clean up on route change.

## 8. Quality bar
- Text contrast at least 4.5:1; visible focus states; alt text on images.
- Use `next/image` for all photos.
- Lighthouse target: 90+ for performance, accessibility and SEO.
- Never invent company facts, figures, certifications or testimonials. Use marked placeholders.
