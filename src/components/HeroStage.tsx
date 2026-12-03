"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";

import { productById } from "@/data/products";
import { formatINR } from "@/lib/format";
import { cx } from "@/lib/ui";

/** The four colours boAt lists for the Airdopes 311 PRO (variant names from boat-lifestyle.com). */
const COLOURS = [
  { id: "black", name: "Active Black", swatch: "#141414" },
  { id: "grey", name: "Space Grey", swatch: "#a3a3a6" },
  { id: "lavender", name: "Lavender Rush", swatch: "#f0c6d6" },
  { id: "blue", name: "Dusk Blue", swatch: "#a3cbea" },
] as const;

type ColourId = (typeof COLOURS)[number]["id"];

const SIZES = "(min-width: 1024px) 52vw, 92vw";

/**
 * Hero product stage: the ₹999 pick, large, with a colour switcher.
 * Only Active Black loads up front (it is the LCP image). The other colours
 * mount once the browser is idle, so switching cross-fades without a flash.
 */
export function HeroStage() {
  const pick = productById["airdopes-311-pro"];
  const [active, setActive] = useState<ColourId>("black");
  const [othersReady, setOthersReady] = useState(false);
  const uid = useId();

  useEffect(() => {
    const ready = () => setOthersReady(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(ready, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(ready, 1200);
    return () => clearTimeout(t);
  }, []);

  const current = COLOURS.find((c) => c.id === active) ?? COLOURS[0];

  return (
    <figure className="panel-in relative isolate aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-red text-white sm:aspect-[5/4] lg:aspect-auto lg:h-[min(76svh,40rem)]">
      {/* Oversized price as texture, echoing boAt's own campaign art. */}
      <span
        aria-hidden="true"
        className="numeral pointer-events-none absolute -right-[0.04em] top-1/2 -z-10 -translate-y-[58%] select-none text-[clamp(12rem,46vw,30rem)] text-[#cf1e15]"
      >
        999
      </span>

      {/* Colour switcher */}
      <fieldset className="absolute left-5 top-5 z-10 flex items-center gap-3 sm:left-6 sm:top-6">
        <legend className="sr-only">Airdopes 311 PRO colour</legend>
        <div className="flex items-center gap-2">
          {COLOURS.map((c) => (
            <label key={c.id} className="relative block">
              <input
                type="radio"
                name={`${uid}-colour`}
                value={c.id}
                checked={active === c.id}
                onChange={() => setActive(c.id)}
                className="peer sr-only"
              />
              <span className="sr-only">{c.name}</span>
              <span
                aria-hidden="true"
                style={{ backgroundColor: c.swatch }}
                className={cx(
                  "block size-7 cursor-pointer rounded-full ring-2 ring-offset-2 ring-offset-red transition-[box-shadow,transform] duration-200",
                  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-white",
                  active === c.id ? "ring-white" : "ring-white/0 hover:scale-110",
                )}
              />
            </label>
          ))}
        </div>
        <span className="text-[0.9rem] font-medium">
          {current.name}
        </span>
      </fieldset>

      {/* Product */}
      <div className="absolute inset-x-[4%] top-[14%] bottom-[25%] sm:inset-x-[8%] sm:bottom-[19%] lg:inset-x-[6%]">
        {COLOURS.map((c) => {
          const isActive = c.id === active;
          if (c.id !== "black" && !othersReady && !isActive) return null;
          return (
            <div
              key={c.id}
              aria-hidden={!isActive}
              className={cx(
                "absolute inset-0 transition-[opacity,transform] duration-500 ease-(--ease-out-quart)",
                isActive ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0",
              )}
            >
              <Image
                src={`/img/airdopes-311-pro-${c.id}.webp`}
                alt={
                  isActive
                    ? `boAt Airdopes 311 PRO earbuds in ${c.name} floating above their charging case with a transparent lid`
                    : ""
                }
                fill
                sizes={SIZES}
                {...(c.id === "black" ? { preload: true } : { loading: "lazy" as const })}
                className="float object-contain drop-shadow-[0_30px_32px_rgba(60,0,0,0.38)]"
              />
            </div>
          );
        })}
      </div>

      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
        <span>
          <span className="label block text-white">Our pick under ₹1,000</span>
          <span className="headline mt-1.5 block text-[1.55rem] sm:text-[2rem]">Airdopes 311 PRO</span>
          <span className="mt-0.5 block text-[0.95rem] text-white">Up to 50 h total playback</span>
        </span>
        <span className="text-right">
          <span className="numeral block text-[3.2rem] sm:text-[4.25rem]">{formatINR(pick.price)}</span>
          <span className="label block text-white">
            MRP <s>{formatINR(pick.mrp)}</s>
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
