import { QUICK_ANSWER } from "@/data/content";
import { products, tiers } from "@/data/products";
import { container } from "@/lib/ui";
import { PairFinder } from "@/components/PairFinder";
import { ProductCard } from "@/components/ProductCard";

/** H2 #1 — the commercial core of the page. */
export function BudgetTiers() {
  return (
    <section id="picks" aria-labelledby="picks-title" className="pt-20 sm:pt-28">
      <div className={container}>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="picks-title" className="display text-[clamp(2.75rem,7vw,5.5rem)] lg:col-span-7">
            Best boAt earbuds by budget
          </h2>
          {/* The quotable 40–60-word answer: first text under the first H2. */}
          <div className="border-l-[3px] border-red pl-5 lg:col-span-5 lg:pb-2">
            <p className="label text-red-text">The short answer</p>
            <p className="mt-2.5 text-[1.08rem] leading-[1.6] text-ink">{QUICK_ANSWER}</p>
          </div>
        </div>

        <PairFinder />

        <div className="mt-20 space-y-20 sm:mt-28 sm:space-y-28">
          {tiers.map((tier) => {
            const items = products.filter((p) => p.tier === tier.id);
            return (
              <section
                key={tier.id}
                id={tier.id}
                aria-labelledby={`${tier.id}-title`}
                className="grid gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <header className="lg:col-span-4">
                  <div className="lg:sticky lg:top-28">
                    <p className="label flex items-center gap-3 text-muted">
                      <span className="text-ink">{tier.index}</span>
                      <span aria-hidden="true" className="h-px w-8 bg-ink/30" />
                      {tier.label}
                    </p>
                    <h3 id={`${tier.id}-title`} className="headline mt-4 text-[clamp(1.9rem,3.4vw,2.6rem)]">
                      {tier.heading}
                    </h3>
                    <p className="mt-4 max-w-[46ch] text-[1.02rem] leading-relaxed text-ink/80">{tier.blurb}</p>
                  </div>
                </header>

                <div className={items.length > 1 ? "grid gap-6 md:grid-cols-2 lg:col-span-8" : "lg:col-span-8"}>
                  {items.map((p) => (
                    <ProductCard key={p.id} product={p} wide={items.length === 1} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
