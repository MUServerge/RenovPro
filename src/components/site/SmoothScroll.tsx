"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Inertial scrolling for wheel and trackpad; touch keeps the native feel.
export default function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ autoRaf: true, lerp: 0.11, anchors: { offset: -90 }, autoToggle: true });
    lenis.current = l;
    (window as unknown as { __lenis?: Lenis }).__lenis = l;
    return () => {
      l.destroy();
      lenis.current = null;
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  // a new page starts at the top, without animating there
  useEffect(() => {
    if (!window.location.hash) lenis.current?.scrollTo(0, { immediate: true, force: true });
  }, [path]);

  return null;
}
