# DESIGN — Price-tag editorial

**Mode:** Persuade (commercial-investigation landing page).
**Idea:** the page is organised by what the buyer will spend, so the price ruler under the hero and the budget tiers carry the structure. Facts look like retail tags and spec stamps.

## Colour (tokens in `src/app/globals.css`)
| Token | Hex | Use |
|---|---|---|
| paper | `#f2f0ea` | page background, product world |
| paper-2 | `#e8e4da` | price ruler band |
| card | `#ffffff` | product tiles (matches studio photo backgrounds) |
| ink / ink-2 / ink-3 | `#0e0e0f` / `#18181a` / `#232326` | comparison section, finder, footer |
| red | `#e3241b` | prices, primary CTAs, hero panel (white text 4.6:1) |
| red-text | `#c21e15` | small red text on paper (5.3:1) |
| red-bright | `#ff5a4e` | red text on ink (6.3:1) |
| muted / muted-dark | `#5e5a52` / `#a8a39a` | secondary text on paper / ink |

## Type
- **Archivo** variable (wght + wdth). `display` 800 @ 72% width for H1/H2; `headline` 750 @ 80% for H3/H4; `numeral` 800 @ 68% for prices.
- **IBM Plex Mono** 400/500 for uppercase spec labels (`label`).
- ₹ comes from 2 KB Archivo/Plex subsets (`src/assets/fonts`) so latin-ext is never downloaded.

## Shape and spacing
Radii: 1.5rem (feature panels), 1.25rem (cards), 0.75rem (spec grid), full (buttons, chips). Container 1320px, 20/32px gutters, 12-column grid.

## Motion
Transform-only hero entrance (text is visible from first paint); scroll-driven reveals and battery bars via `animation-timeline: view()` with a fixed 180px range; header hairline via `scroll()`. All disabled under `prefers-reduced-motion`.

## Don’ts
No boAt logo artwork (text wordmark + “student concept” disclosure only), no ratings, no glass/gradient decoration, no opacity-0 entrances on above-the-fold content.
