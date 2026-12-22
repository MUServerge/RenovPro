"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useT } from "./useT";

type Item = { src: string; video: boolean; label: string };

/*
 * Full-screen viewer for every photo or clip marked with `data-zoom`
 * (value = file to show; `data-zoom-video` for clips). Mounted once in the
 * layout; arrows and swipe move through the items of the current page.
 */
export default function ZoomLayer() {
  const { t } = useT();
  const [items, setItems] = useState<Item[]>([]);
  const [at, setAt] = useState(-1);
  const path = usePathname();
  const open = at >= 0;

  useEffect(() => setAt(-1), [path]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const hit = (e.target as HTMLElement).closest?.("[data-zoom]") as HTMLElement | null;
      if (!hit) return;
      e.preventDefault();
      const all = Array.from(document.querySelectorAll<HTMLElement>("[data-zoom]"));
      setItems(all.map((n) => ({ src: n.dataset.zoom!, video: "zoomVideo" in n.dataset, label: n.dataset.zoomLabel ?? "" })));
      setAt(all.indexOf(hit));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const step = useCallback((d: number) => setAt((i) => (i < 0 ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAt(-1);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [open, step]);

  if (!open) return null;
  const it = items[at];
  const btn = "grid h-12 w-12 place-items-center border-2 border-white/25 text-xl text-white transition hover:border-rp-clay hover:text-rp-clay";
  let x0 = 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={it.label || t("Agrandissement")}
      className="rp-zoomlayer fixed inset-0 z-[70] flex flex-col bg-rp-night/95 backdrop-blur"
      onClick={() => setAt(-1)}
      onTouchStart={(e) => (x0 = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 text-sm font-bold text-white lg:px-[3vw]" onClick={(e) => e.stopPropagation()}>
        <p>
          <span className="tabular-nums text-rp-clay">
            {String(at + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          {it.label && <span className="ml-4 text-white/80">{it.label}</span>}
        </p>
        <button type="button" aria-label={t("Fermer")} className={btn} onClick={() => setAt(-1)}>
          ✕
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 lg:px-24">
        {it.video ? (
          <video
            key={it.src}
            src={it.src}
            autoPlay
            loop
            playsInline
            controls
            className="rp-zoomitem max-h-full max-w-full"
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={it.src} src={it.src} alt={it.label} className="rp-zoomitem max-h-full max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
        )}
        {items.length > 1 && (
          <>
            <button
              type="button"
              aria-label={t("Précédent")}
              className={`${btn} absolute left-3 top-1/2 hidden -translate-y-1/2 lg:grid`}
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
            >
              ←
            </button>
            <button
              type="button"
              aria-label={t("Suivant")}
              className={`${btn} absolute right-3 top-1/2 hidden -translate-y-1/2 lg:grid`}
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
            >
              →
            </button>
          </>
        )}
      </div>
    </div>
  );
}
