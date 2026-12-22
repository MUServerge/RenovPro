"use client";

import { useEffect, useRef } from "react";

// Short jobsite clips from renovprofrance.fr (muted, re-encoded small).
const CLIPS = [
  ["v-pistolet", "Peinture au pistolet"],
  ["v-beton", "Béton ciré"],
  ["v-plafond", "Peinture et enduit"],
  ["v-elec", "Électricité"],
  ["v-facade", "Sur le chantier"],
  ["v-platrerie", "Plâtrerie"],
  ["v-enduit", "Béton ciré"],
];

// Clips play only while they are on screen.
export default function VideoReel() {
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
    return () => io.disconnect();
  }, []);

  return (
    <ul
      ref={host}
      className="rp-noscroll -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 lg:mx-0 lg:grid lg:grid-cols-7 lg:gap-3 lg:overflow-visible lg:px-0"
    >
      {CLIPS.map(([file, label]) => (
        <li key={file} className="relative aspect-[9/16] w-[58vw] shrink-0 snap-center overflow-hidden bg-rp-night sm:w-[34vw] lg:w-auto">
          <video
            muted
            loop
            playsInline
            preload="none"
            poster={`/site/video/${file}.jpg`}
            aria-label={label}
            className="h-full w-full object-cover"
          >
            <source src={`/site/video/${file}.mp4`} type="video/mp4" />
          </video>
          <span className="absolute bottom-0 left-0 bg-white px-3 py-1.5 text-xs font-bold text-rp-ink">{label}</span>
        </li>
      ))}
    </ul>
  );
}
