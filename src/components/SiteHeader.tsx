import { BOAT_TWS_COLLECTION, VERIFIED_ON_ISO, VERIFIED_ON_SHORT } from "@/lib/site";
import { container } from "@/lib/ui";

const NAV = [
  { href: "#picks", label: "Picks by budget" },
  { href: "#finder", label: "Find your pair" },
  { href: "#compare", label: "Compare" },
  { href: "#faq", label: "FAQs" },
];

export function SiteHeader() {
  return (
    <>
      <a
        href="#main"
        className="btn btn-red sr-only z-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <div className="bg-ink text-muted-dark">
        <p className={`${container} label py-2 text-center text-[0.6875rem] normal-case tracking-[0.02em] sm:text-xs`}>
          Student concept for a university SEO &amp; SEM assignment · Not an official boAt page ·
          Prices checked on boat-lifestyle.com,{" "}
          <time dateTime={VERIFIED_ON_ISO}>{VERIFIED_ON_SHORT}</time>
        </p>
      </div>

      <header className="site-header sticky top-0 z-40">
        <div className={`${container} flex h-16 items-center justify-between gap-6`}>
          <a href="#top" className="group flex items-baseline gap-3">
            <span className="numeral text-[2rem] leading-none">boAt</span>{" "}
            <span className="label hidden text-muted sm:inline">Earbuds guide</span>
            <span className="sr-only">, back to top</span>
          </a>

          <nav aria-label="On this page" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-ink/80 transition-colors hover:bg-ink/[0.06] hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a href={BOAT_TWS_COLLECTION} className="btn btn-ink min-h-10 px-4 py-2 text-[0.95rem]">
            Shop earbuds <span aria-hidden="true" className="arrow">→</span>
          </a>
        </div>

        {/* Mobile: section links as a swipeable row instead of a hidden menu. */}
        <nav aria-label="On this page" className="border-t border-line/70 md:hidden">
          <ul className={`${container} scroll-x no-scrollbar flex gap-1 py-1.5`}>
            {NAV.map((item) => (
              <li key={item.href} className="shrink-0">
                <a
                  href={item.href}
                  className="inline-flex min-h-10 items-center rounded-full px-3 text-[0.9rem] font-medium text-ink/80 active:bg-ink/[0.06]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
