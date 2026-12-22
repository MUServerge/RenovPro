"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from "react";
import { attach } from "./gl";

/*
 * A photo drawn through the site's WebGL effects (see gl.ts). The plain
 * <img> stays in the markup for search engines, screen readers and as the
 * fallback when WebGL or motion is unavailable.
 */
export default function GLPhoto({
  src,
  alt,
  className = "",
  eager,
  ...rest
}: { src: string; alt: string; className?: string; eager?: boolean } & React.HTMLAttributes<HTMLDivElement>) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!host.current || !canvas.current) return;
    return attach(host.current, canvas.current, src) ?? undefined;
  }, [src]);

  return (
    <div ref={host} className={`rp-gl ${className}`} {...rest}>
      <img src={src} alt={alt} loading={eager ? undefined : "lazy"} />
      <canvas ref={canvas} aria-hidden />
    </div>
  );
}
