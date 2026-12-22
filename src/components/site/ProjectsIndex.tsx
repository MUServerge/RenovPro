"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "./Link";
import { useState } from "react";
import GLPhoto from "./GLPhoto";
import Tilt from "./Tilt";
import { PROJECTS } from "./data";
import { useT } from "./useT";

const num = (n: number) => String(n + 1).padStart(2, "0");

/*
 * Projects index. Wide screens: a list of names on the left drives a 3D
 * stack of that project's photos on the right. Small screens: one block
 * per project with a swipeable photo row.
 */
export default function ProjectsIndex() {
  const { t } = useT();
  const [active, setActive] = useState(0);
  const p = PROJECTS[active];

  return (
    <>
      {/* ---------- wide screens ---------- */}
      <div className="hidden min-h-[calc(100vh-72px)] grid-cols-[1fr_1.05fr] items-center gap-[5vw] lg:grid">
        <div>
          <ol>
            {PROJECTS.map((x, n) => {
              const on = n === active;
              return (
                <li key={x.key} className="border-t border-white/10 last:border-b">
                  <Link
                    href={`/site/realisations/${x.key}`}
                    onMouseEnter={() => setActive(n)}
                    onFocus={() => setActive(n)}
                    className="group flex items-baseline gap-[1.6vw] py-[1.7vh]"
                  >
                    <span className={`w-8 text-xs font-bold tabular-nums transition ${on ? "text-rp-clay" : "text-white/35"}`}>{num(n)}</span>
                    <span
                      className={`whitespace-nowrap text-[3.1vw] font-extrabold leading-[1.05] tracking-[-0.01em] transition-all duration-300 ${
                        on ? "translate-x-3 text-white" : "text-white/30"
                      }`}
                    >
                      {x.place}
                    </span>
                    <span aria-hidden className={`ml-auto text-2xl transition-all duration-300 ${on ? "text-rp-clay" : "-translate-x-3 opacity-0"}`}>
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <p key={p.key} className="rp-rise mt-[4vh] max-w-md border-l-2 border-rp-clay pl-4 text-white/70">
            {t(p.text)}
          </p>
        </div>

        <div className="relative h-[72vh]">
          {PROJECTS.map((x, n) => {
            const on = n === active;
            return (
              <Tilt key={x.key} max={8} className={`absolute inset-0 transition-opacity duration-500 ${on ? "" : "pointer-events-none opacity-0"}`}>
                <Link href={`/site/realisations/${x.key}`} aria-hidden={!on} tabIndex={-1} data-cursor={t("Voir")} className={`rp-deck block h-full ${on ? "rp-deck-on" : ""}`}>
                  <GLPhoto src={`/site/${x.key}-2.jpg`} alt="" eager={!n} className="rp-deck-b" />
                  <GLPhoto src={`/site/${x.key}-1.jpg`} alt={t(x.caps[0])} eager={!n} className="rp-deck-a" />
                  <GLPhoto src={`/site/${x.key}-3.jpg`} alt="" eager={!n} className="rp-deck-c" />
                  <span className="rp-deck-tag">
                    <span className="text-rp-clay">{num(n)}</span> {t("Voir le projet")} →
                  </span>
                </Link>
              </Tilt>
            );
          })}
        </div>
      </div>

      {/* ---------- small screens ---------- */}
      <ol className="space-y-16 lg:hidden">
        {PROJECTS.map((x, n) => (
          <li key={x.key}>
            <p className="text-xs font-bold tabular-nums text-rp-clay">{num(n)}</p>
            <h2 className="mt-1 text-4xl font-extrabold leading-tight">{x.place}</h2>
            <p className="mt-3 text-white/70">{t(x.text)}</p>
            <div className="rp-noscroll -mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5">
              {[1, 2, 3].map((k) => (
                <Link key={k} href={`/site/realisations/${x.key}`} className="relative aspect-[4/5] w-[72vw] shrink-0 snap-center sm:w-[42vw]">
                  <GLPhoto src={`/site/${x.key}-${k}.jpg`} alt={t(x.caps[k - 1])} className="h-full" />
                  <span className="absolute bottom-0 left-0 bg-rp-night/80 px-2.5 py-1 text-[11px] font-semibold">{t(x.caps[k - 1])}</span>
                </Link>
              ))}
            </div>
            <Link
              href={`/site/realisations/${x.key}`}
              className="mt-6 inline-flex items-center gap-3 text-sm font-bold underline decoration-rp-clay decoration-2 underline-offset-8"
            >
              {t("Voir le projet")} <span aria-hidden>→</span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
