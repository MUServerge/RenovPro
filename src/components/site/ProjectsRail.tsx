"use client";

import { useEffect, useRef } from "react";
import { PROJECTS } from "./data";

// Desktop: vertical scroll drives a horizontal rail. Mobile: native swipe.
export default function ProjectsRail() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const w = wrap.current;
      const t = track.current;
      if (!w || !t) return;
      if (window.innerWidth < 1024) {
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
    <div ref={wrap} className="lg:h-[520vh]">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden">
        <div className="mb-8 flex items-end justify-between gap-6 px-5 lg:mb-[4vh] lg:px-[6vw]">
          <h2 className="font-display text-[11vw] font-semibold leading-[0.92] tracking-[-0.03em] sm:text-6xl lg:text-[5vw]">
            Nos <em className="font-serif font-normal italic text-rp-clay">réalisations</em>
          </h2>
          <p className="hidden pb-2 text-xs uppercase tracking-[0.24em] text-rp-bone/50 lg:block">Continuez à défiler →</p>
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
                <span className="rp-outline hidden font-display text-[11vw] font-semibold leading-none lg:block">
                  {String(n + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-rp-clay">Projet {p.place}</p>
                  <h3 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-[-0.01em] lg:text-[2.3vw]">{p.title}</h3>
                  <p className="mt-3 max-w-sm text-rp-bone/70">{p.text}</p>
                </div>
              </div>
              <figure className="relative order-1 h-[52vh] overflow-hidden rounded-[1.6rem] lg:order-2 lg:h-[64vh]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/site/${p.key}-1.jpg`} alt={p.caps[0]} loading="lazy" className="h-full w-full object-cover" />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-rp-night/70 px-3 py-1 text-xs backdrop-blur">{p.caps[0]}</figcaption>
              </figure>
              <div className="order-3 grid grid-cols-2 gap-4 lg:grid-cols-1 lg:gap-[2vw]">
                {[2, 3].map((k) => (
                  <figure key={k} className="relative h-[24vh] overflow-hidden rounded-[1.2rem] lg:h-auto">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/site/${p.key}-${k}.jpg`} alt={p.caps[k - 1]} loading="lazy" className="h-full w-full object-cover lg:absolute lg:inset-0" />
                    <figcaption className="absolute bottom-3 left-3 rounded-full bg-rp-night/70 px-2.5 py-0.5 text-[11px] backdrop-blur">{p.caps[k - 1]}</figcaption>
                  </figure>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mx-[6vw] mt-[4vh] hidden h-px bg-rp-bone/15 lg:block">
          <div ref={bar} className="h-full origin-left bg-rp-clay" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>
    </div>
  );
}
