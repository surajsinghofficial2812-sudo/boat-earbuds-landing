import Image from "next/image";

import { productsByPrice, type Product } from "@/data/products";
import { formatINR } from "@/lib/format";
import { VERIFIED_ON_SHORT } from "@/lib/site";
import { container, cx } from "@/lib/ui";

/**
 * Signature element: the six picks placed on a price ruler, so the page's
 * organising idea (budget) is visible before any scrolling. Each stop links
 * to the product's card further down.
 */
export function PriceRail() {
  const groups = productsByPrice.reduce<{ price: number; items: Product[] }[]>((acc, p) => {
    const last = acc[acc.length - 1];
    if (last && last.price === p.price) last.items.push(p);
    else acc.push({ price: p.price, items: [p] });
    return acc;
  }, []);

  const min = groups[0].price;
  const max = groups[groups.length - 1].price;
  const position = (price: number) => 3 + ((price - min) / (max - min)) * 94;

  return (
    <div className="border-y border-line bg-paper-2">
      <div className={`${container} py-6 sm:py-8`}>
        <div className="label flex flex-wrap items-baseline justify-between gap-2 text-muted">
          <p>The six picks on one price ruler</p>
          <p>Tap a pair to jump to it · {VERIFIED_ON_SHORT}</p>
        </div>

        <ol
          aria-label="The six picks, ordered by price"
          className="scroll-x no-scrollbar relative mt-5 flex snap-x gap-7 pb-1 md:block md:h-[13rem] md:overflow-visible md:pb-0 md:before:absolute md:before:inset-x-0 md:before:top-[8.8rem] md:before:h-px md:before:bg-ink/25 md:before:content-['']"
        >
          {groups.map((group) => {
            const x = position(group.price);
            const align = x < 10 ? "md:translate-x-0" : x > 90 ? "md:-translate-x-full" : "md:-translate-x-1/2";
            return (
              <li
                key={group.price}
                className={cx("relative shrink-0 snap-start before:absolute before:-right-7 before:left-0 before:top-[8.8rem] before:h-px before:bg-ink/25 before:content-[''] last:before:right-0 md:absolute md:top-0 md:left-(--x) md:before:hidden", align)}
                style={{ "--x": `${x}%` } as React.CSSProperties}
              >
                <div className="flex gap-3">
                  {group.items.map((p) => (
                    <a
                      key={p.id}
                      href={`#${p.id}`}
                      className="group flex w-[7.5rem] flex-col items-center text-center"
                      aria-label={`${p.name}, ${formatINR(p.price)}: jump to details`}
                    >
                      <span className="relative block size-[4.75rem] overflow-hidden rounded-full bg-card ring-1 ring-ink/10 transition-transform duration-300 ease-(--ease-out-quart) group-hover:-translate-y-1 group-hover:ring-ink/30">
                        <Image
                          src={p.image}
                          alt=""
                          fill
                          sizes="76px"
                          className="object-contain p-1.5"
                        />
                      </span>
                      <span className="mt-2 line-clamp-2 h-[2.5rem] text-[0.82rem] font-medium leading-tight text-ink/85 group-hover:text-ink">
                        {p.shortName}
                      </span>
                    </a>
                  ))}
                </div>
                <div className="relative mt-3 flex flex-col items-center">
                  <span aria-hidden="true" className="relative z-10 block size-2.5 rounded-full bg-red ring-4 ring-paper-2" />
                  <span className="numeral mt-2.5 text-[2rem]">{formatINR(group.price)}</span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
