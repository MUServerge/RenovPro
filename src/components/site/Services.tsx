"use client";

import { useState } from "react";
import { SERVICES } from "./data";

export default function Services() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-[6vw]">
      <ul className="border-t border-rp-ink/15">
        {SERVICES.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.name} className="border-b border-rp-ink/15">
              <button
                type="button"
                aria-expanded={on}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group flex w-full items-baseline gap-4 py-4 text-left lg:py-5"
              >
                <span className={`w-7 font-display text-sm tabular-nums transition ${on ? "text-rp-clay" : "text-rp-ink/40"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`font-display text-[7.2vw] font-semibold leading-none tracking-[-0.02em] transition-all duration-300 sm:text-4xl lg:text-[3vw] ${
                    on ? "translate-x-2 text-rp-ink" : "text-rp-ink/35 group-hover:text-rp-ink/70"
                  }`}
                >
                  {s.name}
                </span>
              </button>
              {/* mobile: photo opens in place */}
              <div className={`grid transition-[grid-template-rows] duration-500 lg:hidden ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <div className="flex gap-4 pb-5 pl-11">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/site/${s.img}.jpg`} alt={s.name} loading="lazy" className="h-40 w-32 shrink-0 rounded-xl object-cover" />
                    <p className="text-sm text-rp-ink/70">{s.text}</p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* desktop: sticky photo that follows the hovered trade */}
      <div className="hidden lg:block">
        <div className="sticky top-24">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-rp-ink/10">
            {SERVICES.map((s, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={s.name}
                src={`/site/${s.img}.jpg`}
                alt={s.name}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                  i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
                }`}
              />
            ))}
            <span className="absolute left-5 top-5 rounded-full bg-rp-bone px-3 py-1 text-xs font-medium">
              {String(active + 1).padStart(2, "0")} / {SERVICES.length}
            </span>
          </div>
          <p key={active} className="rp-rise mt-5 max-w-md text-lg text-rp-ink/75">
            {SERVICES[active].text}
          </p>
        </div>
      </div>
    </div>
  );
}
