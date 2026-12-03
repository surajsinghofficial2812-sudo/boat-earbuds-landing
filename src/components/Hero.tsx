import Image from "next/image";

import { QUICK_ANSWER } from "@/data/content";
import { productById } from "@/data/products";
import { formatINR } from "@/lib/format";
import { VERIFIED_ON_ISO, VERIFIED_ON_SHORT } from "@/lib/site";
import { container } from "@/lib/ui";
import { PriceRail } from "@/components/PriceRail";

export function Hero() {
  const pick = productById["airdopes-311-pro"];

  return (
    <section id="top" aria-labelledby="page-title" className="relative">
      <div className={`${container} grid gap-x-12 pb-12 pt-8 sm:pt-12 lg:grid-cols-12 lg:pb-16 lg:pt-16`}>
        <div className="flex flex-col lg:col-span-7">
          <p className="rise label flex items-center gap-2.5 text-muted" style={{ "--i": 0 } as React.CSSProperties}>
            <span aria-hidden="true" className="inline-block size-2 bg-red" />
            Buying guide · Updated <time dateTime={VERIFIED_ON_ISO}>{VERIFIED_ON_SHORT}</time>
          </p>

          <h1
            id="page-title"
            className="rise display mt-5 text-[clamp(3.4rem,10.5vw,7.75rem)]"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            Best boAt earbuds{" "}
            <span className="text-red-text">for every budget</span>
          </h1>

          <div
            className="rise mt-8 max-w-[62ch] border-l-[3px] border-red pl-5 sm:mt-10"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            <p className="label text-red-text">The short answer</p>
            <p className="mt-2.5 text-[1.125rem] leading-[1.6] text-ink sm:text-[1.1875rem]">
              {QUICK_ANSWER}
            </p>
          </div>

          <div className="rise mt-8 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
            <a href="#finder" className="btn btn-red">
              Find my pair <span aria-hidden="true" className="arrow">→</span>
            </a>
            <a href={pick.url} className="btn btn-ghost">
              Shop Airdopes 311 PRO · {formatINR(pick.price)}
            </a>
          </div>
        </div>

        <div className="mt-12 lg:col-span-5 lg:mt-0">
          <figure className="panel-in relative isolate aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-red text-white sm:aspect-[5/5] lg:aspect-[4/5]">
            <span
              aria-hidden="true"
              className="numeral pointer-events-none absolute -right-[0.06em] top-[0.02em] -z-10 select-none text-[clamp(11rem,38vw,21rem)] text-[#cf1e15]"
            >
              999
            </span>
            <p className="label absolute left-6 top-6 text-white">Our pick under ₹1,000</p>

            <div className="absolute inset-x-[6%] top-[12%] bottom-[22%]">
              <Image
                src="/img/airdopes-311-pro-black.webp"
                alt="boAt Airdopes 311 PRO earbuds in Active Black floating above their charging case with a transparent lid"
                fill
                preload
                sizes="(min-width: 1024px) 38vw, 88vw"
                className="float object-contain drop-shadow-[0_28px_30px_rgba(60,0,0,0.35)]"
              />
            </div>

            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
              <span>
                <span className="label block normal-case tracking-[0.04em] text-white">boAt</span>
                <span className="headline mt-1 block text-[1.6rem] sm:text-[1.9rem]">Airdopes 311 PRO</span>
                <span className="mt-1 block text-[0.95rem] text-white">Up to 50 h total playback</span>
              </span>
              <span className="text-right">
                <span className="numeral block text-[3.4rem] sm:text-[4rem]">{formatINR(pick.price)}</span>
                <span className="label block text-white">
                  MRP <s>{formatINR(pick.mrp)}</s>
                </span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      <PriceRail />
    </section>
  );
}
