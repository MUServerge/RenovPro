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
                <span className={`w-7 text-sm font-bold tabular-nums transition ${on ? "text-rp-blush" : "text-rp-ink/35"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`text-[6.4vw] font-extrabold leading-tight transition-all duration-300 sm:text-3xl lg:text-[2.3vw] ${
                    on ? "translate-x-2 text-rp-ink underline decoration-rp-clay decoration-4 underline-offset-8" : "text-rp-ink/35 group-hover:text-rp-ink/70"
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
                    <img src={`/site/${s.img}.jpg`} alt={s.name} loading="lazy" className="h-40 w-32 shrink-0 object-cover" />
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
        <div className="sticky top-24 border-2 border-rp-clay p-3">
          <div className="relative aspect-[4/5] overflow-hidden bg-rp-ink/10">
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
            <span className="absolute left-0 top-0 bg-rp-clay px-3 py-1.5 text-xs font-bold">
              {String(active + 1).padStart(2, "0")} / {SERVICES.length}
            </span>
          </div>
          <p key={active} className="rp-rise min-h-[5.5rem] px-2 pb-1 pt-4 text-rp-ink/75">
            {SERVICES[active].text}
          </p>
        </div>
      </div>
    </div>
  );
}
