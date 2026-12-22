"use client";

import { useEffect, useRef } from "react";
import { useT } from "./useT";

// Short jobsite clips from renovprofrance.fr (muted, re-encoded small).
const CLIPS = [
  ["v-pistolet", "Peinture au pistolet"],
  ["v-beton", "Béton ciré"],
  ["v-plafond", "Peinture et enduit"],
  ["v-elec", "Électricité"],
  ["v-facade", "Sur le chantier"],
  ["v-platrerie", "Plâtrerie"],
  ["v-enduit", "Béton ciré"],
  ["v-machine", "Peinture et enduit"],
  ["v-texture", "Béton ciré"],
];

// A swipeable strip; clips play only while they are on screen.
export default function VideoReel() {
  const { t } = useT();
  const host = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const vids = Array.from(host.current?.querySelectorAll("video") ?? []);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }
      },
      { threshold: 0.35 },
    );
    vids.forEach((v) => io.observe(v));

    // cards turn away from the centre of the strip as it scrolls
    const ul = host.current!;
    let raf = 0;
    const flow = () => {
      raf = 0;
      const box = ul.getBoundingClientRect();
      const mid = box.left + box.width / 2;
      for (const li of Array.from(ul.children) as HTMLElement[]) {
        const r = li.getBoundingClientRect();
        const d = Math.max(-1, Math.min(1, (r.left + r.width / 2 - mid) / (box.width / 2)));
        li.style.setProperty("--fy", `${(-d * 26).toFixed(1)}deg`);
        li.style.setProperty("--fz", `${(-Math.abs(d) * 60).toFixed(0)}px`);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(flow);
    };
    flow();
    ul.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      ul.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const move = (dir: number) => host.current?.scrollBy({ left: dir * host.current.clientWidth * 0.6, behavior: "smooth" });
  const arrow = "grid h-11 w-11 place-items-center border-2 border-white/25 text-lg transition hover:border-rp-clay hover:text-rp-clay";

  return (
    <div className="relative">
      <div className="absolute -top-[4.6rem] right-0 hidden gap-2 lg:flex">
        <button type="button" aria-label={t("Vidéos précédentes")} onClick={() => move(-1)} className={arrow}>
          ←
        </button>
        <button type="button" aria-label={t("Vidéos suivantes")} onClick={() => move(1)} className={arrow}>
          →
        </button>
      </div>
      <ul ref={host} className="rp-flow rp-noscroll -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 py-6 lg:-mx-[6vw] lg:scroll-px-[6vw] lg:px-[6vw]">
        {CLIPS.map(([file, label]) => (
          <li
            key={file}
            data-zoom={`/site/video/${file}.mp4`}
            data-zoom-video
            data-zoom-label={t(label)}
            className="relative aspect-[9/16] w-[58vw] shrink-0 snap-center overflow-hidden bg-rp-night sm:w-[34vw] lg:w-[15.5vw] lg:snap-start">
            <video muted loop playsInline preload="none" poster={`/site/video/${file}.jpg`} aria-label={t(label)} className="h-full w-full object-cover">
              <source src={`/site/video/${file}.mp4`} type="video/mp4" />
            </video>
            <span className="absolute bottom-0 left-0 bg-white px-3 py-1.5 text-xs font-bold text-rp-ink">{t(label)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
