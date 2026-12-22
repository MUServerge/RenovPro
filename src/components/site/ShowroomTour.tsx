"use client";

import { useEffect, useRef, useState } from "react";
import GLPhoto from "./GLPhoto";
import { useT } from "./useT";

const STOPS = [
  { title: "Matières & détails", img: "show-2" },
  { title: "Conception personnalisée", img: "show-3" },
  { title: "Signature Renov PRO", img: "show-4" },
];
const num = (n: number) => String(n + 1).padStart(2, "0");

/*
 * Wide screens: the photo stays pinned while the three themes scroll past
 * and swap it. Small screens: each theme carries its own photo.
 */
export default function ShowroomTour() {
  const { t } = useT();
  const [active, setActive] = useState(0);
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = Array.from(host.current!.querySelectorAll<HTMLElement>("[data-stop]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.stop));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={host} className="lg:grid lg:grid-cols-[1.15fr_1fr] lg:gap-[6vw]">
      <div className="hidden lg:block">
        <div className="sticky top-[14vh] h-[72vh]">
          {STOPS.map((s, n) => (
            <GLPhoto
              key={s.img}
              src={`/site/${s.img}.jpg`}
              alt={`Showroom Renov PRO — ${t(s.title)}`}
              data-zoom={`/site/${s.img}.jpg`}
              data-zoom-label={t(s.title)}
              className={`!absolute inset-0 transition-all duration-700 ${n === active ? "" : "pointer-events-none scale-[0.96] opacity-0"}`}
            />
          ))}
          <p className="absolute -bottom-9 left-0 text-sm font-bold tabular-nums">
            <span className="text-rp-clay">{num(active)}</span> <span className="opacity-40">/ {num(STOPS.length - 1)}</span>
          </p>
          <div className="absolute -left-5 top-0 h-full w-0.5 bg-rp-ink/10">
            <span className="block w-full bg-rp-clay transition-all duration-500" style={{ height: `${((active + 1) / STOPS.length) * 100}%` }} />
          </div>
        </div>
      </div>

      <ol>
        {STOPS.map((s, n) => (
          <li key={s.img} data-stop={n} className="flex flex-col justify-center py-10 lg:min-h-[78vh] lg:py-0">
            <span
              className={`text-[22vw] font-extrabold leading-none transition-colors duration-500 lg:text-[9vw] ${
                n === active ? "text-rp-clay" : "text-rp-ink/10"
              }`}
            >
              {num(n)}
            </span>
            <h3 className={`mt-2 text-3xl font-extrabold leading-tight transition-opacity duration-500 lg:text-[3.2vw] ${n === active ? "" : "lg:opacity-30"}`}>
              {t(s.title)}
            </h3>
            <GLPhoto
              src={`/site/${s.img}.jpg`}
              alt={`Showroom Renov PRO — ${t(s.title)}`}
              data-zoom={`/site/${s.img}.jpg`}
              data-zoom-label={t(s.title)}
              className="mt-6 aspect-[4/3] lg:hidden"
            />
          </li>
        ))}
      </ol>
    </div>
  );
}
