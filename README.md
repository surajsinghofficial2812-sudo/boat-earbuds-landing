# Best boAt Earbuds — SEO + AEO + GEO landing page (student concept)

A single landing page that targets **“best boAt earbuds”** and its budget cluster
(“boat earbuds under 1000 / 1500 / 2000”, “best boat earbuds with noise cancellation”).
Built for a university SEO & SEM assignment. **Not an official boAt page.**

Every product name, price and spec comes from boat-lifestyle.com, checked on
**3 December 2026**. See `src/data/products.ts` for the per-field sources.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000  (forwards to /best-boat-earbuds/)
npm run build      # static export into ./out
npx serve out      # preview the exported site
```

Node 20+ required (built with Node 24, Next.js 16.5, React 19, Tailwind CSS 4).

## Hosting on GitHub Pages

The site is a **static export** (`output: "export"`), deployed by
`.github/workflows/deploy-pages.yml` on every push to `main`:

1. Repository → **Settings → Pages → Source: GitHub Actions**.
2. Push to `main`. The workflow builds with the repo's base path
   (`/<repo-name>`) and publishes `out/` to `https://<user>.github.io/<repo-name>/`.

Because Pages only serves files:
- images are pre-generated WebP files in `public/img/` at 160–1200 px, picked by
  a custom loader (`src/lib/image-loader.ts`) — no image server needed;
- the root page forwards to `/best-boat-earbuds/` with a meta refresh;
- `noindex` is a meta tag (Pages cannot send an `X-Robots-Tag` header).

## Indexing (demo vs production)

| Setting | Demo (default) | Production (on boat-lifestyle.com) |
|---|---|---|
| `SITE_INDEXABLE` | unset | `true` |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` (Pages URL in CI) | `https://www.boat-lifestyle.com` |
| Robots meta | `noindex, nofollow` | `index, follow, max-image-preview:large` |
| `robots.txt` | `Allow: /` (so crawlers can read the noindex) | `Allow: /` + sitemap |
| `sitemap.xml` | empty | the page URL |
| Canonical | self-referencing | self-referencing |

Copy `.env.example` to `.env.local` to change these.

## Structure

```
src/
  app/
    layout.tsx                  fonts (Archivo variable + IBM Plex Mono), <html lang="en-IN">
    best-boat-earbuds/page.tsx  metadata + JSON-LD + page composition
    best-boat-earbuds/opengraph-image.jpg (+ .alt.txt)
    robots.ts, sitemap.ts, icon.svg, globals.css (design tokens, motion)
  components/
    SiteHeader, Hero, PriceRail, PairFinder (client), BudgetTiers, ProductCard,
    ChooseGuide, CompareTable (client), Faq, CtaBand, SiteFooter
  data/
    products.ts   six verified products + budget tiers
    content.ts    quotable answer, 5 FAQs, 4 explainers (single source for page + JSON-LD)
  lib/
    image-loader.ts  maps next/image widths to the WebP files in public/img
    schema.ts     JSON-LD @graph + build-time guards (title < 60, meta < 155,
                  answer 40–60 words, exactly 5 FAQs)
    site.ts, format.ts, ui.ts
```

The build fails if the SEO title, meta description, quotable answer or FAQ count
drift outside the brief's limits.
