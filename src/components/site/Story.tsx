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
      <div className="rp-dark sticky top-0 h-[100svh] overflow-hidden">
        {gl ? (
          <div className={`absolute inset-0 ${free ? "" : "pointer-events-none"}`}>
            <Apartment3D progress={progress} floor={floor} paint={paint} onReady={setGl} />
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/site/in-1.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        )}

        <div className="rp-veil-l pointer-events-none absolute inset-0 hidden lg:block" />

        {/* hero */}
        <div
          ref={heroRef}
          className="pointer-events-none absolute inset-0 flex flex-col justify-end px-5 pb-[12svh] pt-24 lg:justify-center lg:px-[6vw] lg:pb-0"
        >
          <div className="rp-veil-b absolute inset-0 lg:hidden" />
          <span className="rp-ghost !left-[5vw] !top-[16vh] hidden lg:block">Rénovation</span>
          <h1 className="rp-rise relative max-w-[14ch] text-[10.5vw] font-extrabold leading-[1.05] sm:text-6xl lg:text-[4.6vw]">
            Construction et rénovation luxe et <span className="text-rp-clay">haut de gamme</span>
          </h1>
          <p className="rp-rise relative mt-5 max-w-md text-base text-white/75 sm:text-lg" style={{ animationDelay: ".15s" }}>
            Notre objectif est de délivrer un service cinq-étoiles
          </p>
          <div className="rp-rise pointer-events-auto relative mt-8 flex flex-wrap items-center gap-4" style={{ animationDelay: ".3s" }}>
            <a href="#contact" className="rp-btn">
              Nous contacter
            </a>
            <a href="#realisations" className="rp-btn-line">
              Nos réalisations
            </a>
          </div>
          <p className="rp-rise relative mt-10 hidden text-xs font-semibold text-white/50 lg:block" style={{ animationDelay: ".45s" }}>
            ↓ Faites défiler : la rénovation d&apos;un appartement, étape par étape
          </p>
        </div>

        {/* chapters */}
        {chapter > 0 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-7 pt-24 lg:inset-y-0 lg:left-[6vw] lg:right-auto lg:flex lg:w-[28vw] lg:min-w-[360px] lg:flex-col lg:justify-center lg:p-0">
            <div className="rp-veil-b absolute inset-0 lg:hidden" />
            <div key={chapter} className="rp-rise relative">
              <p className="flex items-center gap-3 text-xs font-bold text-white/60">
                <span className="h-0.5 w-7 bg-rp-clay" />
                Étape {chapter} / {SEGMENTS - 1}
              </p>
              <h2 className="mt-3 text-4xl font-extrabold leading-tight lg:text-[3.2vw]">{ch.t}</h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/75 lg:text-lg">{ch.d}</p>
              {ch.tags.length > 0 && (
                <p className="mt-4 text-sm font-semibold text-rp-clay">{ch.tags.join("  ·  ")}</p>
              )}

              {free && (
                <div className="pointer-events-auto mt-5 space-y-4 lg:mt-7">
                  <div>
                    <p className="text-xs font-bold text-white/55">Sol</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {FLOORS.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          aria-pressed={floor === f.id}
                          onClick={() => setFloor(f.id)}
                          className={`flex items-center gap-2 border-2 py-1.5 pl-1.5 pr-3.5 text-sm font-semibold transition ${
                            floor === f.id ? "border-rp-clay bg-rp-clay text-rp-night" : "border-white/25 hover:border-white/70"
                          }`}
                        >
                          <span className="h-6 w-6 border border-black/20" style={{ background: f.swatch }} />
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white/55">Murs : {PAINTS[paint].label}</p>
                    <div className="mt-2 flex gap-2.5">
                      {PAINTS.map((c, i) => (
                        <button
                          key={c.hex}
                          type="button"
                          aria-label={c.label}
                          aria-pressed={paint === i}
                          onClick={() => setPaint(i)}
                          className={`h-9 w-9 border-2 transition ${paint === i ? "border-rp-clay outline outline-2 outline-offset-2 outline-rp-clay" : "border-white/30 hover:border-white"}`}
                          style={{ background: c.hex }}
                        />
                      ))}
                    </div>
                  </div>
                  <a href="#estimation" className="rp-btn">
                    Estimer mon projet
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
                  className={`group flex w-full items-center justify-end gap-3 text-[11px] font-bold transition ${
                    on ? "text-white" : "text-white/35 hover:text-white/80"
                  }`}
                >
                  <span className={on ? "" : "opacity-0 transition group-hover:opacity-100"}>{c.k}</span>
                  <span className={`block h-px transition-all ${on ? "h-0.5 w-10 bg-rp-clay" : "w-5 bg-current"}`} />
                </button>
              </li>
            );
          })}
        </ol>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
          <div ref={barRef} className="h-full origin-left bg-gradient-to-r from-rp-clay to-rp-blush" style={{ transform: "scaleX(0)" }} />
        </div>
        {free && (
          <p className="pointer-events-none absolute right-5 top-20 text-[11px] font-semibold text-white/50 lg:bottom-8 lg:right-[3vw] lg:top-auto">
            ↻ Glissez pour faire tourner
          </p>
        )}
      </div>
    </section>
  );
}
