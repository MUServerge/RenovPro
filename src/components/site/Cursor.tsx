"use client";

import { useEffect, useRef } from "react";
import { useT } from "./useT";

// Desktop pointer: a dot that grows into a labelled disc over photos and links.
export default function Cursor() {
  const { t } = useT();
  const dot = useRef<HTMLDivElement>(null);
  const big = useRef("");
  big.current = t("Agrandir");

  useEffect(() => {
    const el = dot.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.documentElement.classList.add("rp-has-cursor");
    let x = -100,
      y = -100,
      cx = -100,
      cy = -100,
      raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.style.opacity = "1";
      const t = e.target as HTMLElement;
      const zoom = t.closest?.("[data-zoom]");
      const label = zoom ? big.current : ((t.closest?.("[data-cursor]") as HTMLElement | null)?.dataset.cursor ?? "");
      el.dataset.label = label;
      el.classList.toggle("rp-cursor-big", !!label);
      el.classList.toggle("rp-cursor-link", !label && !!t.closest?.("a,button"));
    };
    const tick = () => {
      raf = requestAnimationFrame(tick);
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px,${cy}px,0)`;
    };
    const hide = () => (el.style.opacity = "0");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("rp-has-cursor");
    };
  }, []);

  return <div ref={dot} className="rp-cursor" aria-hidden />;
}
