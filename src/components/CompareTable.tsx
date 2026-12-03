"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import { products, type Product } from "@/data/products";
import { formatINR } from "@/lib/format";
import { VERIFIED_ON_LABEL } from "@/lib/site";
import { cx } from "@/lib/ui";

type SortKey = "price" | "playback" | "anc" | "latency";
type Dir = "ascending" | "descending";

const SORTS: Record<SortKey, { get: (p: Product) => number; defaultDir: Dir }> = {
  price: { get: (p) => p.price, defaultDir: "ascending" },
  playback: { get: (p) => p.playbackHours, defaultDir: "descending" },
  anc: { get: (p) => p.ancDb ?? -1, defaultDir: "descending" },
  latency: { get: (p) => p.latencyMs, defaultDir: "ascending" },
};

const maxHours = Math.max(...products.map((p) => p.playbackHours));

function NotListed({ what }: { what: string }) {
  return (
    <span className="text-muted-dark">
      <span aria-hidden="true">—</span>
      <span className="sr-only">{what} not listed by boAt</span>
    </span>
  );
}

function SortButton({
  active,
  dir,
  onClick,
  children,
}: {
  active: boolean;
  dir: Dir;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        "label inline-flex items-center gap-1.5 whitespace-nowrap rounded-md py-1 text-left transition-colors",
        active ? "text-paper" : "text-muted-dark hover:text-paper",
      )}
    >
      {children}
      <span aria-hidden="true" className={cx("text-[0.7rem]", !active && "opacity-40")}>
        {active ? (dir === "ascending" ? "▲" : "▼") : "↕"}
      </span>
    </button>
  );
}

export function CompareTable() {
  const [sort, setSort] = useState<{ key: SortKey; dir: Dir }>({ key: "price", dir: "ascending" });

  const rows = useMemo(() => {
    const { get } = SORTS[sort.key];
    const sign = sort.dir === "ascending" ? 1 : -1;
    return [...products].sort((a, b) => sign * (get(a) - get(b)) || a.price - b.price);
  }, [sort]);

  function toggle(key: SortKey) {
    setSort((s) =>
      s.key === key
        ? { key, dir: s.dir === "ascending" ? "descending" : "ascending" }
        : { key, dir: SORTS[key].defaultDir },
    );
  }

  const sortButton = (k: SortKey, text: string) => (
    <SortButton active={sort.key === k} dir={sort.dir} onClick={() => toggle(k)}>
      {text}
    </SortButton>
  );

  const ariaSort = (k: SortKey) => (sort.key === k ? sort.dir : undefined);
  const th = "px-3 py-3.5 text-left align-bottom font-normal whitespace-normal";
  const plainTh = cx(th, "label text-muted-dark");

  return (
    <div data-reveal>
      <p className="mb-3 text-[0.9rem] text-muted-dark md:hidden">Swipe the table sideways to see every spec.</p>
      <div className="compare scroll-x relative rounded-2xl ring-1 ring-line-dark" role="region" aria-labelledby="compare-table-title" tabIndex={0}>
        <table className="w-full min-w-[66rem] border-collapse whitespace-nowrap text-[0.95rem]">
          <caption className="sr-only">
            Specifications of six boAt earbuds from their boat-lifestyle.com product pages, checked {VERIFIED_ON_LABEL}.
            Column headers with buttons can be sorted.
          </caption>
          <thead className="border-b border-line-dark bg-ink-2 [&_.label]:tracking-[0.04em]">
            <tr>
              <th scope="col" className={cx(plainTh, "sticky left-0 z-[2] bg-ink-2")}>Earbuds</th>
              <th scope="col" className={th} aria-sort={ariaSort("price")}>
                {sortButton("price", "Price")}
              </th>
              <th scope="col" className={th} aria-sort={ariaSort("playback")}>
                {sortButton("playback", "Total playback")}
              </th>
              <th scope="col" className={th} aria-sort={ariaSort("anc")}>
                {sortButton("anc", "ANC")}
              </th>
              <th scope="col" className={plainTh}>Mics</th>
              <th scope="col" className={plainTh}>Drivers</th>
              <th scope="col" className={plainTh}>Water</th>
              <th scope="col" className={th} aria-sort={ariaSort("latency")}>
                {sortButton("latency", "BEAST™ latency")}
              </th>
              <th scope="col" className={plainTh}>10-min ASAP™ Charge</th>
              <th scope="col" className={plainTh}>Bluetooth</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id} className="border-b border-line-dark last:border-b-0">
                <th scope="row" className="min-w-[12rem] whitespace-normal bg-ink px-3 py-4 text-left font-normal">
                  <a href={`#${p.id}`} className="group flex items-center gap-3">
                    <span className="relative block size-12 shrink-0 overflow-hidden rounded-lg bg-card">
                      <Image src={p.image} alt="" fill sizes="48px" className="object-contain p-0.5" />
                    </span>
                    <span className="min-w-[8.5rem] font-semibold leading-tight text-paper group-hover:underline group-hover:underline-offset-4">
                      {p.shortName}
                    </span>
                  </a>
                </th>
                <td className="px-3 py-4">
                  <span className="numeral text-[1.6rem] text-paper">{formatINR(p.price)}</span>
                </td>
                <td className="px-3 py-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 shrink-0 font-semibold tabular-nums">{p.playbackHours} h</span>
                    <span aria-hidden="true" className="h-1.5 w-16 overflow-hidden rounded-full bg-ink-3">
                      <span
                        className="bar-fill block h-full rounded-full bg-red-bright"
                        style={{ width: `${(p.playbackHours / maxHours) * 100}%` }}
                      />
                    </span>
                  </div>
                </td>
                <td className="px-3 py-4">
                  {p.ancDb ? (
                    <span className="font-semibold">
                      {p.ancDb}dB{p.ancType === "Hybrid ANC" ? <span className="font-normal text-muted-dark"> hybrid</span> : null}
                    </span>
                  ) : (
                    <NotListed what="ANC" />
                  )}
                </td>
                <td className="px-3 py-4">
                  {p.mics}
                  {p.micNote ? <sup className="text-red-bright" title={p.micNote}>*</sup> : null}
                  <span className="text-muted-dark"> · {p.micTech}</span>
                </td>
                <td className="px-3 py-4">{p.drivers}</td>
                <td className="px-3 py-4">{p.water}</td>
                <td className="px-3 py-4 tabular-nums">{p.latencyMs}ms</td>
                <td className="px-3 py-4">
                  {p.fastCharge ? `${p.fastCharge.split("= ")[1]} play` : <NotListed what="ASAP Charge figure" />}
                </td>
                <td className="px-3 py-4">{p.bluetooth ?? <NotListed what="Bluetooth version" />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-[0.9rem] leading-relaxed text-muted-dark">
        Total playback includes recharges from the case. “—” means boAt does not list the figure on the product page.{" "}
        <span className="text-red-bright">*</span> {products.find((p) => p.micNote)?.micNote}
      </p>
    </div>
  );
}
