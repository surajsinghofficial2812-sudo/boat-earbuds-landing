import { products } from "@/data/products";
import { BOAT_TWS_COLLECTION, VERIFIED_ON_ISO, VERIFIED_ON_LABEL } from "@/lib/site";
import { container } from "@/lib/ui";

const DATA_NOTES = [
  "Airdopes 311 PRO: boAt's product title and description say up to 50 hours of total playback, while the same page's title tag and meta description say 45 hours. This page uses the 50-hour figure from the product description.",
  "Airdopes Prime 702 ANC: the spec table, title and FAQs say up to 48dB hybrid ANC; one product image says 46dB. This page uses 48dB. The mic count (6) appears only in boAt's product images.",
  "Warranty: boAt's product FAQs state a 1-year warranty on true wireless earbuds; the site banner advertises “12+3 months”. The conditions for the extra 3 months were not verified.",
  "Ratings and review counts are not shown because they were not verified for every product. Prices and stock change often.",
];

export function SiteFooter() {
  return (
    <footer className="on-ink bg-ink text-paper/80">
      <div className={`${container} grid gap-12 py-16 sm:py-20 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <p className="numeral text-[2.4rem] text-paper">boAt</p>
          <p className="label mt-1 text-muted-dark">Earbuds guide · concept</p>
          <p className="mt-6 max-w-[42ch] text-[0.98rem] leading-relaxed">
            A student concept built for a university SEO &amp; SEM assignment. It is not affiliated with,
            endorsed by or published by boAt or Imagine Marketing Limited. boAt, Airdopes, Nirvana, ENx™,
            BEAST™ and ASAP™ are trademarks of their owners.
          </p>
          <p className="mt-4 text-[0.98rem]">
            Last checked: <time dateTime={VERIFIED_ON_ISO}>{VERIFIED_ON_LABEL}</time>
          </p>
        </div>

        <div className="lg:col-span-4">
          <p className="label text-muted-dark">Sources</p>
          <ul className="mt-4 space-y-2.5 text-[0.98rem]">
            {products.map((p) => (
              <li key={p.id}>
                <a href={p.url} className="underline decoration-paper/25 underline-offset-4 hover:text-paper hover:decoration-paper">
                  {p.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href={BOAT_TWS_COLLECTION}
                className="underline decoration-paper/25 underline-offset-4 hover:text-paper hover:decoration-paper"
              >
                boAt true wireless earbuds collection
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-4">
          <p className="label text-muted-dark">Data notes</p>
          <ul className="mt-4 space-y-3 text-[0.92rem] leading-relaxed">
            {DATA_NOTES.map((n) => (
              <li key={n} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.55em] inline-block size-1.5 shrink-0 bg-red-bright" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line-dark">
        <p className={`${container} label py-5 text-muted-dark`}>
          Prices in Indian rupees, inclusive of taxes, as listed on boat-lifestyle.com · Check the product page before buying
        </p>
      </div>
    </footer>
  );
}
