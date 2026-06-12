# Design

Visual system for the Coach mobile PDP. Source of truth is the Figma node
`Coach NA — PDP Next` (`72:3215`). Values below are the exact Figma tokens (kept for
fidelity), with optional OKLCH / tinted-neutral refinements flagged for the production
Next.js app.

## Theme

Light, gallery-like. A soft off-white page lets full-bleed product photography and a dark
texture hero carry all the color. Mobile-first, single column, designed for one-handed use
with a persistent purchase bar.

Scene: a shopper on their phone in daylight, deciding on a $575 bag. The surface should feel
like clean gallery matting around the product, not a chrome-heavy app.

## Color

Faithful Figma values (use these in the Paper build):

| Role | Value | Usage |
| --- | --- | --- |
| Page surface | `#F0F0F0` | App background behind all sections |
| Card / button surface | `#FFFFFF` | UGC tiles, Add to Bag button |
| Text primary | `#000000` | Title, price, labels |
| Text muted | `#575757` @ 70% | "+5 more" tile |
| Link muted | `#000000` @ 70%, underlined | `@coach.ny` |
| Hairline border | `#D2D2D2` | Gallery image borders |
| Control fill (dark) | `#0E0D0C` | Circular "+" add icon background |
| Apple Pay surface | `#353535` | Apple Pay button |
| Apple Pay hairline | `rgba(255,255,255,0.10)` | Apple Pay button border |
| Play button | `#FFFFFF` | Video play affordance |

Refinement for production (optional, do NOT apply in the fidelity Paper build): migrate the
neutrals to OKLCH warm-tinted near-black/near-white so they read as "Coach" rather than raw
black/white. Suggested: ink `oklch(0.16 0.004 60)`, paper `oklch(0.985 0.002 80)`, page
`oklch(0.95 0.002 80)`. Keep chroma tiny (0.002–0.005). Color strategy: **Restrained**, the
photography is the color.

## Typography

- **Body / UI family:** Helvetica Neue LT Pro, "53 Extended" (extended width), weight 400.
  - Fallback stack: `"Helvetica Neue", Helvetica, Arial, system-ui, sans-serif`.
- **Wordmark:** the COACH logo is a serif wordmark, delivered as an asset (not live text).
- **Line height:** 1.25 across UI text.
- **Letter spacing:** 0.2px (token `spacing-xs`) on UI text; the extended face plus slight
  tracking gives the quiet-luxury feel.

### Font files

Official woff2 files live in `public/fonts/`. The PDP uses the **Extended** face everywhere.

| File | Figma style | weight | width | Role |
| --- | --- | --- | --- | --- |
| `HelveticaNeueLTPro-Ex.woff2` | 53 Extended | 400 | 125 | **Primary** — all PDP UI text |
| `HelveticaNeueLTPro-Roman.woff2` | 55 Roman | 400 | 100 | Normal-width body (future) |
| `HelveticaNeueLTPro-Md.woff2` | 65 Medium | 500 | 100 | Emphasis (future) |
| `HelveticaNeueLTPro-Lt.woff2` | 45 Light | 300 | 100 | Light body (future) |
| `HelveticaNeueLTPro-LtEx.woff2` | 43 Light Extended | 300 | 125 | Light extended (future) |

The COACH wordmark is a serif logo delivered as an SVG asset (`public/figma-assets/logo.svg`),
not live text, so no serif font file is needed.

For the Next.js app, load the Extended face with `next/font/local` and expose it as the UI font:

```ts
// app/fonts.ts
import localFont from "next/font/local";

export const helveticaExt = localFont({
  src: "../public/fonts/HelveticaNeueLTPro-Ex.woff2",
  weight: "400",
  display: "swap",
  variable: "--font-ui",
});
```

```css
/* token */
--font-ui: "HelveticaNeueLTPro-Ex", "Helvetica Neue", Helvetica, Arial, sans-serif;
```

In the Paper file, the same face is matched from the system-installed "Helvetica Neue LT Pro"
(style "53 Extended") via `font-stretch: expanded`.

Type scale (fixed, not fluid; mobile):

| Token | Size | Used for |
| --- | --- | --- |
| text-14 | 14px | Title, subtitle, price, section label, button label, `@coach.ny` |
| text-10 | 10px | "+5 more" |

Hierarchy here comes from position, weight of imagery, and grouping rather than large type
contrast. This is intentional editorial restraint, not a flat scale by accident. For the
production app, introduce a larger title step (≈20–24px) if the PDP grows.

## Spacing & Layout

- 8-ish px rhythm. Concrete values from Figma:
  - Page horizontal padding: **10px** each side (content width 410 in a 430 frame).
  - Section vertical gap: **10px**.
  - Gallery inner gap (two images): **5px**.
  - UGC tile gap: **10px**.
  - Action bar button gap: **5px**.
  - Top padding above content: **20px**.
- Single column, full-width sections. Everything is fluid: widths in %/flex, not fixed px.
- Build with flex / auto-layout only. **No absolute positioning** except true overlays
  (the play button centered on the video, the progress indicator over the gallery).

## Border Radius

| Token | Value | Used for |
| --- | --- | --- |
| radius-pill | 800px (≈ fully round) | Add to Bag, Apple Pay buttons |
| radius-lg | 20px | Gallery images, texture hero |
| radius-md | 10px | UGC tiles |
| radius-full | 50% | Play button, "+" icon chip, progress bars (3px caps) |

## Elevation

Minimal. One soft shadow on the primary button:

- Add to Bag: `drop-shadow(0px 14px 17px rgba(0,0,0,0.03))`.

No other cards float. Surfaces sit flat on the page; depth comes from imagery, not shadow.

## Iconography

- Menu (top right): `drag_handle` style (stacked horizontal lines).
- Play: solid triangle inside a white circle (video paused state when shown).
- Add: thin "+" inside a dark circular chip.
- Apple Pay: official partner logo asset, never recolored or rebuilt.

## Components

1. **Header** — flex row, space-between: COACH wordmark (left), menu icon (right).
2. **Product meta** — flex row, space-between, top-aligned: title block (name + variant on
   two lines) left, price right (fixed slot, no wrap).
3. **Gallery** — two images side-by-side (each ~50%, 20px radius, hairline border); the right
   image is video with a centered white play button; a vertical progress indicator (one tall
   bar + short caps) overlays the left edge. Below: a full-width texture hero (144px tall,
   20px radius).
4. **"Out in the wild" (UGC)** — label row (title left, `@coach.ny` underlined link right),
   then a 4-up row of square-ish tiles (10px radius); the 4th tile is a "+5 more" text tile.
5. **Action bar** — two equal pills: Add to Bag (white, dark "+" chip, soft shadow) and
   Apple Pay (dark `#353535`, partner logo). Bottom-anchored, reachable zone.

Each maps 1:1 to a future React component (`<Header>`, `<ProductMeta>`, `<Gallery>`,
`<UgcStrip>`, `<ActionBar>`).

## Motion

- 150–250ms, ease-out (expo/quint). State-conveying only.
- Gallery: horizontal swipe between images (progress indicator reflects position).
- Play: tap reveals video; respect `prefers-reduced-motion` (no autoplay motion).
- Buttons: subtle press/scale and surface darken on tap. No bounce, no decorative loops.

## Imagery

- Product photography is full-bleed within rounded frames; `object-fit: cover`.
- Aspect: hero gallery images are portrait (~0.6 ratio); texture hero is a wide letterbox;
  UGC tiles are tall portrait (~95x122).
- Always provide alt text. Lazy-load below-the-fold (UGC, texture) in production.

## Responsive

Mobile is the design target. Scaling rules:

- Container caps at a comfortable phone width (~430px) and centers on larger viewports.
- All sections use flex with fluid % widths so the layout breathes between 320px and 430px.
- Fixed-width slots only for icons and the price (so columns stay aligned); everything else flexes.
- Heights are content-driven (`fit-content`) except media, which holds aspect ratio.
- Desktop is out of scope for the prototype; when the Next.js app adds it, widen the gallery to
  a multi-column layout and move the action bar inline rather than bottom-fixed.
