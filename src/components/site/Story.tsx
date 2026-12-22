"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { FREE_AT } from "./Apartment3D";
import { CHAPTERS, FLOORS, PAINTS, type FloorId } from "./data";

const Apartment3D = dynamic(() => import("./Apartment3D"), { ssr: false });

const SEGMENTS = CHAPTERS.length; // one screen of scroll per chapter

export default function Story() {
  const wrap = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState(0);
  const [floor, setFloor] = useState<FloorId>("parquet");
  const [paint, setPaint] = useState(0);
  const [gl, setGl] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      const u = p * SEGMENTS;
      // hero and "existant" share the untouched model; the works start after
      progress.current = u < 1 ? u * 0.9 : u < 2 ? 0.9 + (u - 1) * 0.1 : u - 1;
      setChapter(Math.min(SEGMENTS - 1, Math.floor(u)));
      if (heroRef.current) {
        const k = Math.max(0, 1 - u * 1.6);
        heroRef.current.style.opacity = String(k);
        heroRef.current.style.transform = `translateY(${-(1 - k) * 60}px)`;
        heroRef.current.style.visibility = k === 0 ? "hidden" : "visible";
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const free = chapter === SEGMENTS - 1;
  const ch = CHAPTERS[chapter];
  const jump = (i: number) => {
    const el = wrap.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.55) / SEGMENTS) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section ref={wrap} id="top" className="relative" style={{ height: `${SEGMENTS * 95}vh` }}>
      <div className="rp-stage sticky top-0 h-[100svh] overflow-hidden text-rp-bone">
        {gl ? (
          <div className={`absolute inset-0 ${free ? "" : "pointer-events-none"}`}>
            <Apartment3D progress={progress} floor={floor} paint={paint} onReady={setGl} />
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/site/in-1.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        )}

        <div className="rp-side-veil pointer-events-none absolute inset-0 hidden lg:block" />

        {/* hero */}
        <div
          ref={heroRef}
          className="pointer-events-none absolute inset-0 flex flex-col justify-end px-5 pb-[14svh] pt-24 lg:justify-center lg:px-[6vw] lg:pb-0"
        >
          <div className="rp-hero-veil absolute inset-0 lg:hidden" />
          <p className="rp-rise relative text-[11px] uppercase tracking-[0.3em] text-rp-blush sm:text-xs">
            Entreprise tous corps d&apos;état · Paris et toute la France
          </p>
          <h1 className="rp-rise relative mt-4 max-w-[11ch] font-display text-[15vw] font-semibold leading-[0.9] tracking-[-0.03em] sm:text-[11vw] lg:text-[7.2vw]" style={{ animationDelay: ".12s" }}>
            Rénovation <em className="font-serif font-normal italic text-rp-clay">haut de gamme</em>
          </h1>
          <p className="rp-rise relative mt-5 max-w-sm text-base text-rp-bone/75 sm:text-lg" style={{ animationDelay: ".24s" }}>
            Faites défiler : cet appartement va être rénové sous vos yeux.
          </p>
          <div className="rp-rise relative mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-rp-bone/60" style={{ animationDelay: ".4s" }}>
            <span className="rp-scrollcue block h-10 w-px bg-rp-clay" />
            Défiler
          </div>
        </div>

        {/* chapters */}
        {chapter > 0 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-7 pt-24 lg:inset-y-0 lg:left-[6vw] lg:right-auto lg:flex lg:w-[30vw] lg:min-w-[380px] lg:flex-col lg:justify-center lg:p-0">
            <div className="rp-hero-veil absolute inset-0 lg:hidden" />
            <div key={chapter} className="rp-rise relative">
              <p className="flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-rp-blush">
                <span className="font-display text-base font-semibold tabular-nums text-rp-clay">
                  {String(chapter).padStart(2, "0")}
                </span>
                <span className="h-px w-8 bg-rp-clay" />
                {ch.k}
              </p>
              <h2 className="mt-3 font-display text-[9vw] font-semibold leading-[0.98] tracking-[-0.02em] sm:text-5xl lg:text-[3.6vw]">
                {ch.t}
              </h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-rp-bone/75 lg:mt-5 lg:text-lg">{ch.d}</p>
              {ch.tags.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2 lg:mt-6">
                  {ch.tags.map((t) => (
                    <li key={t} className="rounded-full border border-rp-bone/25 px-3 py-1 text-xs text-rp-bone/80">
                      {t}
                    </li>
                  ))}
                </ul>
              )}

              {free && (
                <div className="pointer-events-auto mt-5 space-y-4 lg:mt-7">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-rp-bone/55">Sol</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {FLOORS.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          aria-pressed={floor === f.id}
                          onClick={() => setFloor(f.id)}
                          className={`flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3.5 text-sm transition ${
                            floor === f.id ? "border-rp-clay bg-rp-clay text-rp-night" : "border-rp-bone/25 hover:border-rp-bone/70"
                          }`}
                        >
                          <span className="h-6 w-6 rounded-full border border-black/20" style={{ background: f.swatch }} />
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-rp-bone/55">Murs · {PAINTS[paint].label}</p>
                    <div className="mt-2 flex gap-2.5">
                      {PAINTS.map((c, i) => (
                        <button
                          key={c.hex}
                          type="button"
                          aria-label={c.label}
                          aria-pressed={paint === i}
                          onClick={() => setPaint(i)}
                          className={`h-9 w-9 rounded-full border-2 transition ${paint === i ? "scale-110 border-rp-clay" : "border-rp-bone/30 hover:border-rp-bone"}`}
                          style={{ background: c.hex }}
                        />
                      ))}
                    </div>
                  </div>
                  <a
                    href="#estimation"
                    className="inline-block rounded-full bg-rp-bone px-6 py-3 text-sm font-medium text-rp-night transition hover:bg-rp-clay"
                  >
                    Estimer mon projet →
                  </a>
                </div>
              )}
            </div>
          </div>
        )}

        {/* chapter rail */}
        <ol className="absolute right-[3vw] top-1/2 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
          {CHAPTERS.slice(1).map((c, i) => {
            const on = chapter === i + 1;
            return (
              <li key={c.k}>
                <button
                  type="button"
                  onClick={() => jump(i + 1)}
                  className={`group flex w-full items-center justify-end gap-3 text-[11px] uppercase tracking-[0.2em] transition ${
                    on ? "text-rp-bone" : "text-rp-bone/35 hover:text-rp-bone/80"
                  }`}
                >
                  <span className={on ? "" : "opacity-0 transition group-hover:opacity-100"}>{c.k}</span>
                  <span className={`block h-px transition-all ${on ? "w-10 bg-rp-clay" : "w-5 bg-current"}`} />
                </button>
              </li>
            );
          })}
        </ol>
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-rp-bone/10">
          <div ref={barRef} className="h-full origin-left bg-rp-clay" style={{ transform: "scaleX(0)" }} />
        </div>
        {free && (
          <p className="pointer-events-none absolute right-5 top-20 text-[11px] uppercase tracking-[0.22em] text-rp-bone/50 lg:bottom-8 lg:right-[3vw] lg:top-auto">
            ↻ Glissez pour tourner
          </p>
        )}
      </div>
    </section>
  );
}
