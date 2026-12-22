"use client";

import { useEffect, useRef } from "react";

// Words light up one by one as the paragraph crosses the viewport.
// A "|name|" token becomes an inline photo.
export default function ScrollText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const tokens = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
      const lit = p * spans.length;
      spans.forEach((s, i) => {
        s.style.opacity = String(Math.min(1, Math.max(0.14, lit - i)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <p ref={ref} className={className}>
      {tokens.map((t, i) =>
        t.startsWith("|") ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            data-w
            src={`/site/${t.slice(1, -1)}.jpg`}
            alt=""
            loading="lazy"
            className="mx-[0.15em] inline-block h-[0.82em] w-[1.7em] rounded-full object-cover align-[-0.06em] transition-opacity duration-300"
          />
        ) : (
          <span key={i} data-w className="transition-opacity duration-300">
            {t}{" "}
          </span>
        ),
      )}
    </p>
  );
}
