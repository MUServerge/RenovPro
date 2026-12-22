"use client";

import { useEffect, useRef } from "react";

/*
 * A card that leans in 3D: towards the pointer on desktop, and gently with
 * its position on screen on touch devices. Children marked `rp-pop` float
 * above the card surface.
 */
export default function Tilt({ children, className = "", max = 9 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const set = (rx: number, ry: number) => {
      el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    };

    if (window.matchMedia("(hover: hover)").matches) {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        set(-y * max, x * max);
        el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
        el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
      };
      const leave = () => set(0, 0);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    }

    // touch: lean with the scroll position
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        if (r.bottom < -100 || r.top > vh + 100) return;
        const k = Math.max(-1, Math.min(1, ((r.top + r.height / 2) / vh - 0.5) * 2));
        set(-k * max * 0.9, k * max * 0.35);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [max]);

  return (
    <div ref={ref} className={`rp-tilt ${className}`}>
      <div className="rp-tilt-in">{children}</div>
    </div>
  );
}
