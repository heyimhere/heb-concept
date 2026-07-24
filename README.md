# H-E-B Concept — a résumé served like a grocery run

A single-page portfolio built to look and feel like [heb.com](https://www.heb.com),
but repurposed as a job application. It reskins the familiar H-E-B storefront so
that the "products" are a senior engineer's skills and projects, the promo tiles
map to H-E-B's real core values, and the copy makes the case for why **Jose
Alvarez** wants to work there.

It's a concept piece, and an independent one: not affiliated with, sponsored by,
or endorsed by H-E-B. The H-E-B look is used purely as design homage.

## The concept

Every section is a straight-faced parody of a grocery storefront:

| Storefront element | Repurposed as |
| --- | --- |
| `J·M·A` logo pill (the H-E-B oval) | The candidate's mark |
| Search bar | Functional — search a section name or keyword and it scrolls + highlights it |
| Cart with live count | Skills you "add to cart," pre-loaded with React |
| Red delivery hero | The pitch: *"A senior engineer who already thinks like H-E-B"* |
| Promo value tiles | H-E-B's Service / Heart / Innovation values, tied to real experience |
| "Warm weather essentials" carousel | **What I bring to the table** — skills as product cards |
| "Our Finest" carousel | **Featured projects** |
| Spirit-of-H-E-B feature | *"We're in the people business…"* → the why-H-E-B narrative |
| Order history | Work experience as itemized receipt cards |

### Interactive bits

- **Search** — type into the header search (e.g. `react`, `marriott`, `ruunt`,
  `values`, `hire`) and press Enter; the matching section scrolls into view and
  pulses a coupon-yellow highlight ring.
- **Cart** — the header cart starts with the React skill in it. "Add to cart" on
  any skill card toggles it in or out; the badge count animates, and a dropdown
  lists everything in the cart with per-item remove (✕) and a Clear button.
- **Motion** — an orchestrated hero load sequence, subtle scroll-reveals on each
  section, and a small lift on card hover. All motion respects the OS
  "reduce motion" setting (via Motion's `reducedMotion="user"`).

## Tech stack

- **[Next.js 16](https://nextjs.org)** (App Router) + **React 19** — the page is
  a fully static prerender; only the interactive islands ship JS.
- **[Tailwind CSS v4](https://tailwindcss.com)** — CSS-first config (no
  `tailwind.config.js`); design tokens live in `app/globals.css` under
  `@theme inline`.
- **[Motion](https://motion.dev) 12** (`motion/react`) — load, scroll, and
  micro-interaction animations.
- **TypeScript 5**, ESLint 9.
- Fonts via `next/font`: **Archivo** (display) + **Geist** (body).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build (prerenders to static)
npm run start   # serve the production build
npm run lint    # eslint
```

## Project structure

```
app/
├── layout.tsx              # root layout: fonts, metadata
├── globals.css             # Tailwind entry + design tokens, focus ring, animations
├── page.tsx                # composes the page inside MotionProvider + CartProvider
└── _components/
    ├── data.ts             # all content (skills, projects, experience, values, search index)
    ├── anim.ts             # shared Motion variants
    ├── MotionProvider.tsx  # MotionConfig (reduced-motion aware)
    ├── CartContext.tsx     # shared cart state
    ├── CartMenu.tsx        # header cart button + dropdown
    ├── Header.tsx          # nav, functional search, cart
    ├── Hero.tsx            # pitch + tech-stack "shelf" graphic
    ├── ValueTiles.tsx      # H-E-B values
    ├── SkillsShelf.tsx     # skills as add-to-cart product cards
    ├── ProjectsShelf.tsx   # featured projects
    ├── SpiritSection.tsx   # "people business" feature + narrative
    ├── ExperienceTimeline.tsx
    └── Footer.tsx          # contact + disclaimer
```

**Editing content:** almost all copy lives in `app/_components/data.ts` — skills,
projects, experience, value tiles, the "why H-E-B" reasons, and the search
keyword index. Components stay presentational, so changing what the page says
rarely means touching JSX.

**Editing the look:** brand colors and design tokens are defined once in
`app/globals.css` (`--color-heb-red`, `--color-heb-coupon`, etc.) and exposed as
Tailwind utilities like `bg-heb-red`.

## Disclaimer

This is an independent concept and portfolio project created by Jose Alvarez. It
is not affiliated with, sponsored by, or endorsed by H-E-B, and uses H-E-B's
visual style only as design homage.
