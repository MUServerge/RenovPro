"use client";

import { useEffect, useState } from "react";
import { SERVICES } from "./data";
import { useT } from "./useT";

// Side index of the services page: follows the scroll, jumps on click.
export default function ServiceIndex() {
  const { t } = useT();
  const [active, setActive] = useState(SERVICES[0].slug);

  useEffect(() => {
    const els = SERVICES.map((s) => document.getElementById(s.slug)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label={t("Prestations")} className="sticky top-28 hidden self-start lg:block">
      <ol className="border-l border-rp-ink/15">
        {SERVICES.map((s, n) => {
          const on = s.slug === active;
          return (
            <li key={s.slug}>
              <a
                href={`#${s.slug}`}
                aria-current={on ? "true" : undefined}
                className={`-ml-px flex items-baseline gap-3 border-l-2 py-2 pl-4 text-sm transition ${
                  on ? "border-rp-ink font-extrabold text-rp-ink" : "border-transparent text-rp-mute hover:text-rp-ink"
                }`}
              >
                <span className="w-5 text-[11px] font-bold tabular-nums">{String(n + 1).padStart(2, "0")}</span>
                {t(s.name)}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
