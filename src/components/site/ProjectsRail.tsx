"use client";

import Link from "./Link";
import { useEffect, useRef } from "react";
import GLPhoto from "./GLPhoto";
import { PROJECTS } from "./data";
import { useT } from "./useT";

// Desktop: vertical scroll drives a horizontal rail. Mobile: native swipe.
export default function ProjectsRail() {
  const { t } = useT();
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const w = wrap.current;
      const t = track.current;
      if (!w || !t) return;
      if (window.innerWidth < 960) {
        t.style.transform = "";
        return;
      }
      const r = w.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      t.style.transform = `translate3d(${-p * (t.scrollWidth - window.innerWidth)}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={wrap} className="lg:h-[380vh]">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden">
        <div className="relative mb-8 px-5 lg:mb-[4vh] lg:px-[6vw]">
          <span className="rp-ghost !left-[5vw] !top-[-2vh]">Portfolio</span>
          <div className="relative flex items-end justify-between gap-6">
            <h2 className="flex items-center gap-4 text-3xl font-extrabold sm:text-4xl lg:text-[2.6vw]">
              <span className="h-1 w-10 bg-rp-clay" />
              {t("Nos réalisations")}
            </h2>
            <p className="hidden pb-1 text-xs font-semibold text-white/50 lg:block">{t("Continuez à défiler")} →</p>
          </div>
        </div>

        <div
          ref={track}
          className="rp-noscroll flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 will-change-transform lg:snap-none lg:gap-[5vw] lg:overflow-visible lg:px-[6vw] lg:pb-0"
        >
          {PROJECTS.map((p, n) => (
            <article
              key={p.key}
              className="grid w-[86vw] shrink-0 snap-center gap-4 sm:w-[70vw] lg:w-[78vw] lg:grid-cols-[0.8fr_1fr_0.62fr] lg:gap-[2vw]"
            >
              <div className="order-2 flex flex-col justify-between lg:order-1">
                <span className="hidden text-[9vw] font-extrabold leading-none text-white/10 lg:block">
                  {String(n + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-3xl font-extrabold leading-tight lg:text-[2.4vw]">
                    {t("Projet")} <span className="text-rp-clay">{p.place}</span>
                  </h3>
                  <p className="mt-3 max-w-sm text-white/70">{t(p.text)}</p>
                  <Link
                    href={`/site/realisations/${p.key}`}
                    className="group mt-5 inline-flex items-center gap-3 text-sm font-bold underline decoration-rp-clay decoration-2 underline-offset-8"
                  >
                    {t("Voir le projet")}
                    <span aria-hidden className="transition-transform group-hover:translate-x-1.5">
                      →
                    </span>
                  </Link>
                </div>
              </div>
              <figure className="relative order-1 h-[52vh] overflow-hidden lg:order-2 lg:h-[64vh]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <GLPhoto src={`/site/${p.key}-1.jpg`} alt={t(p.caps[0])} className="h-full" />
                <figcaption className="absolute bottom-0 left-0 bg-rp-night/80 px-3 py-1.5 text-xs font-semibold">{t(p.caps[0])}</figcaption>
              </figure>
              <div className="order-3 grid grid-cols-2 gap-4 lg:grid-cols-1 lg:gap-[2vw]">
                {[2, 3].map((k) => (
                  <figure key={k} className="relative h-[24vh] overflow-hidden lg:h-auto">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <GLPhoto src={`/site/${p.key}-${k}.jpg`} alt={t(p.caps[k - 1])} className="h-full lg:!absolute lg:inset-0" />
                    <figcaption className="absolute bottom-0 left-0 bg-rp-night/80 px-2.5 py-1 text-[11px] font-semibold">{t(p.caps[k - 1])}</figcaption>
                  </figure>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mx-[6vw] mt-[4vh] hidden h-0.5 bg-white/15 lg:block">
          <div ref={bar} className="h-full origin-left bg-rp-clay" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>
    </div>
  );
}
