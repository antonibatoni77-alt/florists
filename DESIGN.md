# Design Style Guide

## Aesthetic Direction

**"Botanical Field Guide"** — the app should feel like a well-worn, high-quality
field guide to plants: calm, earthy, a little editorial, made for someone who
takes their houseplants seriously. Not a generic SaaS dashboard, not a cute
pastel plant-shop app.

Deliberately avoided (per product brief): cream background + terracotta accent
(the default "wellness app" cliché), and dark background + acid/neon green
accent (the default "AI dark mode" cliché). Instead: a genuinely dark, mossy
swamp-green base with muted, layered green accents and warm parchment text —
closer to a botanical illustration plate than a UI mockup.

## Color Palette

Defined as `@theme` tokens in `src/client/index.css`.

- **Swamp** (backgrounds/surfaces): `swamp-950 #0c1712` (app background),
  `swamp-900 #122019` (cards/surfaces), `swamp-800 #1a2d22` (elevated/hover
  surfaces), `swamp-700 #24402f` (borders), `swamp-600 #325640` (stronger
  borders/dividers).
- **Moss** (primary accent — buttons, links, active states): `moss-700
  #416b39` → `moss-300 #a9cf9e`, darkest to lightest.
- **Fern** (secondary accent — icons, highlights, the water/light meter):
  `fern-400 #b0d195`, `fern-300 #c7dfb1`.
- **Parchment** (text on dark surfaces): `parchment-100 #f1ead2` (primary
  text), `parchment-300 #d9cfad` (secondary text), `parchment-500 #a89a78`
  (muted/placeholder text).
- **Clay** (sparse warm accent — used only for toxicity warnings, never as a
  primary UI color): `clay-400 #c9835a`, `clay-500 #ad6540`.

## Typography

- **Display / plant names / headings** — `Fraunces` (variable serif, warm and
  characterful, italics used for scientific/Latin names to evoke field-guide
  typesetting).
- **Body / UI text** — `Work Sans` (clean, humanist, highly legible at small
  sizes for care-instruction copy).
- Both loaded via Google Fonts `@import` at the top of `index.css`. Tailwind
  tokens: `font-display`, `font-body`.

## Spacing & Radius

- Generous, breathable spacing (`p-4`–`p-6` inside cards, `gap-4`–`gap-6`
  between grid items) — this is a reading/reference app, not a dense table.
- Consistent large, soft radius language: `rounded-2xl` for cards/photos,
  `rounded-full` for pills/badges/inputs. No sharp corners anywhere.
- Soft, colored shadows (`shadow-lg shadow-black/30`) instead of default gray
  Tailwind shadows, since the app is on a dark background.

## Motion & Animation

- `--animate-fade-in`, `--animate-fade-in-up`, `--animate-scale-in` utility
  animations defined in `index.css` — used for search results entrance,
  skeleton→content swaps, and modal/detail transitions.
- List entrances are lightly staggered (small per-item `animationDelay`).
- All motion respects `prefers-reduced-motion: reduce` (global override in
  `index.css` collapses durations to near-zero).
- Every interactive element has a visible `focus-visible` ring; touch targets
  are ≥44×44px on mobile.

## Signature Visual Element

A custom illustrative **water-drop / sun-arc meter** (`components/plants/`)
replaces generic bar/star ratings: watering level renders as 1–3 hand-drawn
teardrop shapes filling in with `fern`/`moss` tones; light level renders as a
sun travelling along a quarter-arc gauge from shade to full sun. Both appear
as small badges on search cards and will expand to full-size gauges on the
plant detail view.
