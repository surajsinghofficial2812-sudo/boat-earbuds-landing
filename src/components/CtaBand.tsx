import Image from "next/image";

import { productById } from "@/data/products";
import { formatINR } from "@/lib/format";
import { BOAT_TWS_COLLECTION } from "@/lib/site";
import { container } from "@/lib/ui";

export function CtaBand() {
  const pick = productById["airdopes-311-pro"];
  return (
    <aside aria-label="Shop the recommended pick" className={`${container} pb-20 sm:pb-28`}>
      <div
        data-reveal
        className="relative isolate grid overflow-hidden rounded-[1.5rem] bg-red text-white md:grid-cols-12"
      >
        <div className="p-8 sm:p-12 md:col-span-7 lg:p-14">
          <p className="label text-white">Still deciding?</p>
          <p className="display mt-4 text-[clamp(2.4rem,5.5vw,4.5rem)]">
            Start with the {formatINR(pick.price)} Airdopes 311 PRO.
          </p>
          <p className="mt-5 max-w-[46ch] text-[1.08rem] leading-relaxed text-white">
            Up to 50 hours of total playback, dual ENx™ mics and a 10-minute ASAP™ Charge for 150 minutes
            of play. Available in four colours, including Lavender Rush.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={pick.url} className="btn bg-white text-ink hover:bg-paper">
              Shop Airdopes 311 PRO <span aria-hidden="true" className="arrow">→</span>
            </a>
            <a href={BOAT_TWS_COLLECTION} className="btn btn-ghost text-white">
              See all boAt earbuds
            </a>
          </div>
        </div>
        <div className="relative min-h-[18rem] md:col-span-5 md:min-h-0">
          <Image
            src="/img/airdopes-311-pro-lavender.webp"
            alt="boAt Airdopes 311 PRO earbuds in Lavender Rush with their charging case"
            fill
            sizes="(min-width: 768px) 36vw, 90vw"
            className="object-contain p-8 drop-shadow-[0_24px_28px_rgba(60,0,0,0.35)] md:p-10"
          />
        </div>
      </div>
    </aside>
  );
}
