import Image from "next/image";

import { explainers } from "@/data/content";
import { container, cx } from "@/lib/ui";
import { CompareTable } from "@/components/CompareTable";

const ART: Record<string, { src: string; alt: string }> = {
  "enx-vs-anc": {
    src: "/img/lifestyle-anc-profile.webp",
    alt: "Woman in profile with eyes closed wearing a black boAt earbud, with sound-wave rings drawn around her",
  },
  "playback-hours": {
    src: "/img/lifestyle-311-transparent.webp",
    alt: "boAt Airdopes 311 PRO charging case with a transparent lid resting on glossy black spheres",
  },
  "mics-for-calls": {
    src: "/img/lifestyle-423-slim.webp",
    alt: "Three boAt Airdopes 423 ANC charging cases in pink, black and gold with a pair of black earbuds",
  },
  "beast-mode": {
    src: "/img/lifestyle-beast-mode.webp",
    alt: "Two black boAt Airdopes 131 Gen 2 earbuds against streaks of light suggesting speed",
  },
};

/** H2 #2 — informational intent: comparison and the questions buyers worry about. */
export function ChooseGuide() {
  return (
    <section
      id="compare"
      aria-labelledby="compare-title"
      className="on-ink mt-24 bg-ink py-20 text-paper sm:mt-32 sm:py-28"
    >
      <div className={container}>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="compare-title" className="display text-[clamp(2.75rem,7vw,5.5rem)] lg:col-span-7">
            How to choose boAt earbuds
          </h2>
          <p className="prose-measure text-[1.1rem] leading-relaxed text-paper/80 lg:col-span-5 lg:pb-2">
            Four numbers separate these six pairs: total playback, ANC rating, microphone count and
            latency. Here they are side by side, then what each one means for you.
          </p>
        </div>

        <h3 id="compare-table-title" className="headline mt-16 text-[clamp(1.7rem,3vw,2.3rem)]">
          Compare all six side by side
        </h3>
        <div className="mt-6">
          <CompareTable />
        </div>

        <div className="mt-24 space-y-20 sm:space-y-24">
          {explainers.map((e, i) => {
            const art = ART[e.id];
            const flip = i % 2 === 1;
            return (
              <article
                key={e.id}
                id={e.id}
                aria-labelledby={`${e.id}-title`}
                className="grid items-center gap-8 md:grid-cols-12 md:gap-12"
                data-reveal
              >
                <div className={cx("md:col-span-6", flip && "md:order-2")}>
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[1.25rem] bg-ink-3">
                    <Image
                      src={art.src}
                      alt={art.alt}
                      fill
                      sizes="(min-width: 768px) 46vw, 92vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className={cx("md:col-span-6", flip ? "md:order-1 md:pr-6" : "md:pl-6")}>
                  <p className="label text-red-bright">{String(i + 1).padStart(2, "0")} / 04</p>
                  <h3 id={`${e.id}-title`} className="headline mt-3 text-[clamp(1.8rem,3.2vw,2.5rem)]">
                    {e.heading}
                  </h3>
                  <p className="mt-5 text-[1.2rem] font-medium leading-relaxed text-paper">{e.answer}</p>
                  <p className="mt-4 text-[1.03rem] leading-relaxed text-paper/75">{e.detail}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
