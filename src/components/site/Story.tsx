"use client";

import dynamic from "next/dynamic";
import Link from "./Link";
import { useT } from "./useT";
import { useEffect, useRef, useState } from "react";
import { ROOMS } from "./Apartment3D";
import { CHAPTERS, SERVICES } from "./data";

const Apartment3D = dynamic(() => import("./Apartment3D"), { ssr: false });

const SEGMENTS = CHAPTERS.length; // one screen of scroll per chapter

export default function Story() {
  const { t, lang } = useT();
  const wrap = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState(0);
  const [focus, setFocus] = useState(0);
  const [pct, setPct] = useState(0);
  const [gl, setGl] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const el = wrap.current;
      if (!el) return;
      // some mobile browsers report viewport units wrongly: size the stage from the real window
      if (stage.current) stage.current.style.height = `${window.innerHeight}px`;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      const u = p * SEGMENTS;
      progress.current = u;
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
    const y = top + ((i + 0.55) / SEGMENTS) * (el.offsetHeight - window.innerHeight);
    const lenis = (window as unknown as { __lenis?: { scrollTo(y: number): void } }).__lenis;
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section ref={wrap} id="top" className="rp-dark relative" style={{ height: `${SEGMENTS * 78}vh` }}>
      <div ref={stage} className="rp-dark sticky top-0 h-[100dvh] overflow-hidden">
        {gl ? (
          <div className={`absolute inset-0 ${free ? "" : "pointer-events-none"}`}>
            <Apartment3D progress={progress} focus={focus} onReady={setGl} onLoad={setPct} />
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/site/in-1.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        )}

        <div className="rp-veil-l pointer-events-none absolute inset-0 hidden lg:block" />

        {/* hero */}
        <div
          ref={heroRef}
          className="pointer-events-none absolute inset-0 flex flex-col justify-end px-5 pb-[9svh] pt-24 lg:justify-center lg:px-[6vw] lg:pb-[15vh]"
        >
          <div className="rp-veil-h absolute inset-0 lg:hidden" />
          <p className="rp-rise relative flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-white/60 sm:text-[11px]">
            <span className="h-px w-8 bg-rp-clay" />
            {t("Entreprise tous corps d'état")}
          </p>
          <h1 className="relative mt-4 text-[11.5vw] font-extrabold leading-[0.98] tracking-[-0.02em] sm:text-7xl lg:mt-6 lg:text-[4.4vw]">
            {(lang === "en" ? ["Luxury and", "high-end", "construction"] : ["Construction", "et rénovation", "luxe et"]).map((line, n) => (
              <span key={line} className="rp-line">
                <span style={{ animationDelay: `${0.1 + n * 0.09}s` }}>{line}</span>
              </span>
            ))}
            <span className="rp-line">
              <span className="text-rp-clay" style={{ animationDelay: ".37s" }}>
                {lang === "en" ? "and renovation" : "haut de gamme"}
              </span>
            </span>
          </h1>
          <p className="rp-rise relative mt-5 max-w-sm border-l-2 border-rp-clay pl-4 text-base text-white/75 [@media(max-height:700px)]:hidden sm:text-lg lg:mt-7 lg:[@media(max-height:700px)]:block" style={{ animationDelay: ".5s" }}>
            {t("Notre objectif est de délivrer un service cinq-étoiles")}
          </p>
          <div className="rp-rise pointer-events-auto relative mt-7 flex flex-wrap items-center gap-x-5 gap-y-4 sm:gap-x-7 lg:mt-9" style={{ animationDelay: ".62s" }}>
            <Link href="/site/contact" className="rp-btn">
              {t("Nous contacter")}
            </Link>
            <Link href="/site/realisations" className="group inline-flex items-center gap-3 text-sm font-bold">
              <span className="underline decoration-rp-clay decoration-2 underline-offset-8">{t("Nos réalisations")}</span>
              <span aria-hidden className="transition-transform group-hover:translate-x-1.5">
                →
              </span>
            </Link>
          </div>

          {/* facts and scroll cue along the bottom edge (wide screens) */}
          <div className="rp-rise absolute inset-x-[6vw] bottom-[5vh] hidden items-end justify-between lg:flex" style={{ animationDelay: ".8s" }}>
            <dl className="grid grid-cols-3 gap-[2.5vw] border-t border-white/15 pt-4">
              {[
                [String(SERVICES.length), "corps de métier"],
                ["Paris", "Île-de-France et tout l'Hexagone"],
                ["Showroom", "Saint-Germain-en-Laye"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xl font-extrabold leading-none">{k}</dt>
                  <dd className="mt-1.5 text-xs text-white/55">{t(v)}</dd>
                </div>
              ))}
            </dl>
            <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-white/55">
              {t("Défiler")}
              <span className="rp-cue" />
            </p>
          </div>
        </div>

        {/* chapters */}
        {chapter > 0 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-7 pt-24 lg:inset-y-0 lg:left-[6vw] lg:right-auto lg:flex lg:w-[28vw] lg:min-w-[360px] lg:flex-col lg:justify-center lg:p-0">
            <div className="rp-veil-c absolute inset-0 lg:hidden" />
            <div key={chapter} className="rp-rise relative">
              <p className="flex items-center gap-3 text-xs font-bold text-white/60">
                <span className="h-0.5 w-7 bg-rp-clay" />
                {t("Étape")} {chapter} / {SEGMENTS - 1}
              </p>
              <h2 className="mt-3 text-4xl font-extrabold leading-tight lg:text-[3.2vw]">{t(ch.t)}</h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/75 lg:text-lg">{t(ch.d)}</p>
              {ch.tags.length > 0 && (
                <p className="mt-4 text-sm font-semibold text-rp-clay">{ch.tags.map(t).join("  ·  ")}</p>
              )}

              {free && (
                <div className="pointer-events-auto mt-5 lg:mt-7">
                  <div className="flex flex-wrap gap-2">
                    {ROOMS.map(([label], i) => (
                      <button
                        key={label}
                        type="button"
                        aria-pressed={focus === i}
                        onClick={() => setFocus(i)}
                        className={`border-2 px-3.5 py-2 text-sm font-semibold transition ${
                          focus === i ? "border-rp-clay bg-rp-clay text-rp-night" : "border-white/25 hover:border-white/70"
                        }`}
                      >
                        {t(label)}
                      </button>
                    ))}
                  </div>
                  <Link href="/site/estimation" className="rp-btn mt-6">
                    {t("Estimer mon projet")}
                  </Link>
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
              <li key={c.t}>
                <button
                  type="button"
                  onClick={() => jump(i + 1)}
                  className={`group flex w-full items-center justify-end gap-3 text-[11px] font-bold transition ${
                    on ? "text-white" : "text-white/35 hover:text-white/80"
                  }`}
                >
                  <span className={on ? "" : "opacity-0 transition group-hover:opacity-100"}>{t(c.t)}</span>
                  <span className={`block h-px transition-all ${on ? "h-0.5 w-10 bg-rp-clay" : "w-5 bg-current"}`} />
                </button>
              </li>
            );
          })}
        </ol>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
          <div ref={barRef} className="h-full origin-left bg-rp-clay" style={{ transform: "scaleX(0)" }} />
        </div>
        {gl && pct < 100 && (
          <p className="pointer-events-none absolute right-5 top-24 text-xs font-semibold text-white/60 lg:right-[3vw]">
            {t("Chargement de la maquette 3D…")} {pct} %
          </p>
        )}
        {free && (
          <p className="pointer-events-none absolute right-5 top-20 text-[11px] font-semibold text-white/50 lg:bottom-8 lg:right-[3vw] lg:top-auto">
            ↻ {t("Glissez pour faire tourner")}
          </p>
        )}
      </div>
    </section>
  );
}
