import { productById } from "@/data/products";
import { formatINR } from "@/lib/format";
import { VERIFIED_ON_ISO, VERIFIED_ON_SHORT } from "@/lib/site";
import { container } from "@/lib/ui";
import { HeroStage } from "@/components/HeroStage";
import { PriceRail } from "@/components/PriceRail";

/**
 * Product-led hero: the earbuds take most of the space; copy is the H1, one
 * line and two actions. The 40–60-word quotable answer sits directly below,
 * at the top of the picks section.
 */
export function Hero() {
  const pick = productById["airdopes-311-pro"];

  return (
    <section id="top" aria-labelledby="page-title" className="relative">
      <div
        className={`${container} grid gap-x-10 pb-10 pt-6 sm:pt-10 lg:grid-cols-12 lg:grid-rows-[1fr_auto_1fr] lg:pb-14 lg:pt-10`}
      >
        <div className="lg:col-span-5 lg:row-start-1 lg:self-end">
          <p className="rise label flex items-center gap-2.5 text-muted" style={{ "--i": 0 } as React.CSSProperties}>
            <span aria-hidden="true" className="inline-block size-2 bg-red" />
            Buying guide · Updated <time dateTime={VERIFIED_ON_ISO}>{VERIFIED_ON_SHORT}</time>
          </p>
          <h1
            id="page-title"
            className="rise display mt-4 text-[clamp(3rem,8.6vw,6.4rem)]"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            Best boAt earbuds <span className="text-red-text">for every budget</span>
          </h1>
          <p
            className="rise mt-4 text-[1.15rem] text-ink/75 sm:text-[1.25rem]"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            Six verified picks, from {formatINR(999)} to {formatINR(2449)}.
          </p>
        </div>

        <div className="mt-6 lg:col-span-7 lg:col-start-6 lg:row-span-3 lg:row-start-1 lg:mt-0">
          <HeroStage />
        </div>

        <div
          className="rise mt-6 flex flex-wrap gap-3 lg:col-span-5 lg:row-start-2 lg:mt-8"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          <a href="#finder" className="btn btn-red">
            Find my pair <span aria-hidden="true" className="arrow">→</span>
          </a>
          <a href={pick.url} className="btn btn-ghost">
            Shop Airdopes 311 PRO · {formatINR(pick.price)}
          </a>
        </div>
      </div>

      <PriceRail />
    </section>
  );
}
