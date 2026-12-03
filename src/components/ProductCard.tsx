import Image from "next/image";

import type { Product } from "@/data/products";
import { formatINR } from "@/lib/format";
import { cx } from "@/lib/ui";

type Props = { product: Product; wide?: boolean };

export function ProductCard({ product: p, wide = false }: Props) {
  const specs: { term: string; value: string }[] = [
    { term: "Total playback", value: `Up to ${p.playbackHours} h` },
    { term: "Noise cancellation", value: p.ancDb ? `Up to ${p.ancDb}dB ${p.ancType === "Hybrid ANC" ? "hybrid " : ""}ANC` : "ENx™ calls only" },
    { term: "Mics", value: `${p.mics} · ${p.micTech}` },
    { term: "Drivers", value: p.drivers },
  ];

  return (
    <article
      id={p.id}
      aria-labelledby={`${p.id}-name`}
      data-reveal
      className={cx(
        "group/card flex flex-col overflow-hidden rounded-[1.25rem] bg-card ring-1 ring-ink/[0.07]",
        wide && "md:flex-row",
      )}
    >
      <div className={cx("relative aspect-[4/3] bg-card", wide && "md:aspect-auto md:w-[46%] md:shrink-0")}>
        <Image
          src={p.image}
          alt={p.imageAlt}
          fill
          sizes={wide ? "(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw" : "(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw"}
          className="object-contain p-6 transition-transform duration-500 ease-(--ease-out-quart) group-hover/card:scale-[1.035] sm:p-8"
        />
        <p className="label absolute left-5 top-5 flex items-center gap-2 text-red-text">
          <span aria-hidden="true" className="inline-block size-1.5 bg-red" />
          {p.bestFor}
        </p>
      </div>

      <div className={cx("flex flex-1 flex-col border-t border-line/70 p-6 sm:p-7", wide && "md:border-l md:border-t-0")}>
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <h4 id={`${p.id}-name`} className="headline text-[1.6rem] sm:text-[1.75rem]">
            {p.name}
          </h4>
          <p className="flex items-baseline gap-2">
            <span className="numeral text-[2.6rem] text-red-text">{formatINR(p.price)}</span>
            <span className="text-sm text-muted">
              <span className="sr-only">Maximum retail price </span>MRP <s>{formatINR(p.mrp)}</s>
            </span>
          </p>
        </div>

        <p className="mt-3 text-[1rem] leading-relaxed text-ink/85">{p.summary}</p>

        <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-line/80 ring-1 ring-line/80">
          {specs.map((s) => (
            <div key={s.term} className="bg-card px-3.5 py-3">
              <dt className="label text-[0.6875rem] text-muted">{s.term}</dt>
              <dd className="mt-1 text-[0.98rem] font-semibold leading-snug">{s.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-[0.9rem] text-muted">
          <span className="font-medium text-ink/80">Colours:</span> {p.colours.join(", ")}
        </p>
        {p.priceNote ? <p className="mt-1.5 text-[0.9rem] text-muted">{p.priceNote}</p> : null}

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
          <a href={p.url} className="btn btn-ink">
            View on boat-lifestyle.com <span aria-hidden="true" className="arrow">→</span>
            <span className="sr-only"> ({p.name})</span>
          </a>
          <a
            href="#compare"
            className="text-[0.95rem] font-medium underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
          >
            Compare specs<span className="sr-only"> of {p.shortName} with the other picks</span>
          </a>
        </div>
      </div>
    </article>
  );
}
