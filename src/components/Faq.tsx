import { faqs } from "@/data/content";
import { container } from "@/lib/ui";

/**
 * H2 #3 — five real buyer questions. Native <details> keeps every answer in the
 * HTML (readable by crawlers and answer engines) and works without JavaScript.
 * The visible text matches the FAQPage JSON-LD word for word.
 */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="faq py-20 sm:py-28">
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-12`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 id="faq-title" className="display text-[clamp(2.75rem,6vw,4.75rem)]">
              boAt earbuds FAQs
            </h2>
            <p className="mt-5 max-w-[40ch] text-[1.05rem] leading-relaxed text-ink/80">
              The questions buyers ask most often on Google before choosing a pair, answered in two or
              three lines with prices from boat-lifestyle.com.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ul className="border-t border-ink/80">
            {faqs.map((f, i) => (
              <li key={f.id} className="border-b border-line" data-reveal>
                <details id={f.id} className="group" open={i === 0}>
                  <summary className="flex min-h-16 items-start justify-between gap-6 py-6">
                    <h3 className="headline text-[clamp(1.35rem,2.4vw,1.75rem)]">{f.question}</h3>
                    <span
                      aria-hidden="true"
                      className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-ink/25 text-xl leading-none transition-colors group-hover:border-ink"
                    >
                      <span className="plus block">+</span>
                    </span>
                  </summary>
                  <p className="prose-measure pb-7 text-[1.08rem] sm:pr-12 leading-relaxed text-ink/85">{f.answer}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
