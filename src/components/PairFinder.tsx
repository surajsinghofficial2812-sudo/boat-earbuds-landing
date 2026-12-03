"use client";

import Image from "next/image";
import { useId, useState } from "react";

import { products, type Product } from "@/data/products";
import { formatINR } from "@/lib/format";
import { cx } from "@/lib/ui";

const BUDGETS = [1000, 1500, 2000, 2500] as const;
type Budget = (typeof BUDGETS)[number];

type PriorityId = "value" | "battery" | "anc" | "calls" | "sound" | "gaming";
const PRIORITIES: { id: PriorityId; label: string }[] = [
  { id: "value", label: "Lowest price" },
  { id: "battery", label: "Battery life" },
  { id: "anc", label: "Noise cancellation" },
  { id: "calls", label: "Clear calls" },
  { id: "sound", label: "Sound detail" },
  { id: "gaming", label: "Gaming" },
];

/** Higher score wins. null = product does not qualify for this priority. */
function score(p: Product, priority: PriorityId): number | null {
  switch (priority) {
    case "value":
      return -p.price;
    case "battery":
      return p.playbackHours;
    case "anc":
      return p.ancDb;
    case "calls":
      return p.mics;
    case "sound":
      return p.hiRes ? 100 : (p.driverMm ?? 0);
    case "gaming":
      return -p.latencyMs;
  }
}

/** Ties resolve to the cheaper pair, then to the page's editorial order. */
function rank(pool: Product[], priority: PriorityId): Product[] {
  return pool
    .filter((p) => score(p, priority) !== null)
    .sort(
      (a, b) =>
        (score(b, priority) ?? 0) - (score(a, priority) ?? 0) ||
        a.price - b.price ||
        products.indexOf(a) - products.indexOf(b),
    );
}

const ancLabel = (p: Product) => (p.ancType === "Hybrid ANC" ? "hybrid ANC" : "ANC");

function reason(p: Product, priority: PriorityId, budget: string): string {
  switch (priority) {
    case "value":
      return `${formatINR(p.price)}, the lowest price on this page, with up to ${p.playbackHours} hours of total playback and ${p.mics} ${p.micTech} mics.`;
    case "battery":
      return `Up to ${p.playbackHours} hours of total playback, the most of any pick within ${budget}.`;
    case "anc":
      return `Up to ${p.ancDb}dB ${ancLabel(p)}, the strongest rating within ${budget}.`;
    case "calls":
      return `${p.mics} mics with ${p.micTech} noise reduction, the most within ${budget}.${
        p.micNote ? ` ${p.micNote}` : ""
      }`;
    case "sound":
      return p.hiRes
        ? "Knowles dual drivers and the only pick here with Hi-Res Audio over LDAC."
        : `${p.drivers} drivers, the largest within ${budget}.`;
    case "gaming":
      return `BEAST™ Mode at ${p.latencyMs}ms latency, the lowest listed within ${budget}.`;
  }
}

export function PairFinder() {
  const [budget, setBudget] = useState<Budget>(1500);
  const [priority, setPriority] = useState<PriorityId>("anc");
  const uid = useId();

  const budgetLabel = formatINR(budget);
  const inBudget = products.filter((p) => p.price <= budget);
  const ranked = rank(inBudget, priority);

  let pick = ranked[0];
  let overBudget = false;
  if (!pick) {
    // Nothing qualifies within budget (only possible for ANC under ₹1,000).
    pick = rank(products, priority).sort((a, b) => a.price - b.price)[0];
    overBudget = true;
  }
  const runnerUp = overBudget ? undefined : ranked[1];

  return (
    <section
      id="finder"
      aria-labelledby={`${uid}-title`}
      className="on-ink mt-14 overflow-hidden rounded-[1.5rem] bg-ink text-paper sm:mt-16"
      data-reveal
    >
      <div className="grid lg:grid-cols-12">
        <div className="p-6 sm:p-9 lg:col-span-6 lg:p-10">
          <p className="label text-red-bright">Find your pair</p>
          <h3 id={`${uid}-title`} className="headline mt-3 text-[clamp(1.8rem,3.2vw,2.5rem)]">
            Two taps to the right boAt earbuds
          </h3>

          <fieldset className="mt-8">
            <legend className="label text-muted-dark">1 · Your budget, up to</legend>
            <div className="mt-3 grid grid-cols-4 gap-1 rounded-full bg-ink-3 p-1">
              {BUDGETS.map((b) => (
                <label key={b} className="relative">
                  <input
                    type="radio"
                    name={`${uid}-budget`}
                    value={b}
                    checked={budget === b}
                    onChange={() => setBudget(b)}
                    className="peer sr-only"
                  />
                  <span
                    className={cx(
                      "flex min-h-11 cursor-pointer items-center justify-center rounded-full px-1 text-[0.95rem] font-semibold tabular-nums transition-colors duration-200",
                      "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-red-bright",
                      budget === b ? "bg-paper text-ink" : "text-paper/80 hover:text-paper",
                    )}
                  >
                    {formatINR(b)}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-7">
            <legend className="label text-muted-dark">2 · What matters most</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {PRIORITIES.map((pr) => (
                <label key={pr.id} className="relative">
                  <input
                    type="radio"
                    name={`${uid}-priority`}
                    value={pr.id}
                    checked={priority === pr.id}
                    onChange={() => setPriority(pr.id)}
                    className="peer sr-only"
                  />
                  <span
                    className={cx(
                      "flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-[0.95rem] font-medium transition-colors duration-200",
                      "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-red-bright",
                      priority === pr.id
                        ? "border-red bg-red text-white"
                        : "border-line-dark text-paper/85 hover:border-paper/50",
                    )}
                  >
                    {pr.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div
          className="border-t border-line-dark bg-ink-2 p-6 sm:p-9 lg:col-span-6 lg:border-l lg:border-t-0 lg:p-10"
          aria-live="polite"
          aria-atomic="true"
        >
          <p className="label text-muted-dark">
            {overBudget ? `Nothing here has ANC under ${budgetLabel}. Closest:` : "Your pick"}
          </p>
          <div className="mt-4 grid grid-cols-[7.5rem_1fr] items-center gap-5 sm:grid-cols-[9.5rem_1fr]">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-card">
              <Image src={pick.image} alt="" fill sizes="152px" className="object-contain p-2.5" />
            </div>
            <div>
              <p className="headline text-[1.55rem] sm:text-[1.8rem]">{pick.name}</p>
              <p className="mt-1.5 flex items-baseline gap-2">
                <span className="numeral text-[2.4rem] text-red-bright">{formatINR(pick.price)}</span>
                {overBudget ? (
                  <span className="text-sm text-muted-dark">{formatINR(pick.price - budget)} over budget</span>
                ) : (
                  <span className="text-sm text-muted-dark">
                    MRP <s>{formatINR(pick.mrp)}</s>
                  </span>
                )}
              </p>
            </div>
          </div>

          <p className="mt-5 text-[1.05rem] leading-relaxed text-paper/90">
            {overBudget
              ? `The lowest-priced pick with active noise cancellation: up to ${pick.ancDb}dB ${ancLabel(pick)}.`
              : reason(pick, priority, budgetLabel)}
          </p>

          {runnerUp ? (
            <p className="mt-3 text-[0.95rem] text-muted-dark">
              Also consider:{" "}
              <a href={`#${runnerUp.id}`} className="font-medium text-paper underline decoration-paper/30 underline-offset-4 hover:decoration-paper">
                {runnerUp.shortName}
              </a>{" "}
              ({formatINR(runnerUp.price)})
            </p>
          ) : null}

          <div className="mt-7 flex flex-wrap gap-3">
            <a href={pick.url} className="btn btn-red">
              View on boat-lifestyle.com <span aria-hidden="true" className="arrow">→</span>
              <span className="sr-only"> ({pick.name})</span>
            </a>
            <a href={`#${pick.id}`} className="btn btn-ghost text-paper">
              Read the details<span className="sr-only"> for {pick.shortName}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
