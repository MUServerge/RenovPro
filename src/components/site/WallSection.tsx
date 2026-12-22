"use client";

import { useState } from "react";

// Cross-section of an insulated wall: each layer is one of our trades.
const LAYERS = [
  { w: 110, name: "Mur existant", trade: "Diagnostic", text: "Nous partons du support : état, humidité, planéité.", fill: "url(#rp-h-wall)" },
  { w: 80, name: "Isolant", trade: "Isolation thermique · Mousse PU", text: "Laine de roche ou mousse polyuréthane projetée, selon le support.", fill: "url(#rp-h-iso)" },
  { w: 26, name: "Ossature et réseaux", trade: "Électricité · Plomberie", text: "Gaines et alimentations passent dans l'ossature, invisibles.", fill: "url(#rp-h-rail)" },
  { w: 22, name: "Plaque de plâtre", trade: "Plâtrerie", text: "Doublage vissé, bandes et joints parfaitement plans.", fill: "#e9e4da" },
  { w: 12, name: "Enduit", trade: "Peinture et enduit", text: "Enduit de lissage, ponçage fin avant peinture.", fill: "#d4cdbf" },
  { w: 8, name: "Finition", trade: "Peinture · Béton ciré · Carrelage", text: "La seule couche que vous verrez — elle doit être parfaite.", fill: "#b8935a" },
];

export default function WallSection() {
  const [sel, setSel] = useState(1);
  let x = 20;
  const pos = LAYERS.map((l) => {
    const p = x;
    x += l.w;
    return p;
  });
  const cur = LAYERS[sel];

  return (
    <div className="border border-rp-ink/15 bg-white/50 p-5 sm:p-7">
      <p className="text-xs uppercase tracking-[0.2em] text-rp-brass">Coupe technique</p>
      <p className="mt-1 font-display text-2xl">Ce qu&apos;il y a derrière une belle finition</p>
      <svg viewBox="0 0 300 230" className="mt-4 h-auto w-full" role="group" aria-label="Coupe d'un mur isolé">
        <defs>
          <pattern id="rp-h-wall" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="8" height="8" fill="#cfc8bb" />
            <path d="M0 0V8" stroke="#14171c" strokeWidth="1" opacity=".45" />
          </pattern>
          <pattern id="rp-h-iso" width="20" height="14" patternUnits="userSpaceOnUse">
            <rect width="20" height="14" fill="#f3e6b8" />
            <path d="M0 7Q5 0 10 7T20 7" fill="none" stroke="#14171c" strokeWidth=".8" opacity=".5" />
          </pattern>
          <pattern id="rp-h-rail" width="6" height="26" patternUnits="userSpaceOnUse">
            <rect width="6" height="26" fill="#dfe3e6" />
            <path d="M0 13H6" stroke="#14171c" strokeWidth=".7" opacity=".4" />
          </pattern>
        </defs>
        {LAYERS.map((l, n) => (
          <g
            key={l.name}
            role="button"
            tabIndex={0}
            aria-pressed={sel === n}
            aria-label={l.name}
            onClick={() => setSel(n)}
            onMouseEnter={() => setSel(n)}
            onFocus={() => setSel(n)}
            className="cursor-pointer outline-none"
          >
            {/* widened hit area for thin layers */}
            <rect x={pos[n] - (l.w < 20 ? 4 : 0)} y={8} width={l.w + (l.w < 20 ? 8 : 0)} height={214} fill="transparent" />
            <rect
              x={pos[n]} y={sel === n ? 10 : 22} width={l.w} height={sel === n ? 200 : 176}
              fill={l.fill} stroke="#14171c" strokeWidth={sel === n ? 1.6 : 0.8}
              style={{ transition: "y .3s ease, height .3s ease" }}
            />
          </g>
        ))}
        <path d={`M${pos[sel]} 218H${pos[sel] + cur.w}`} stroke="#b8935a" strokeWidth={2} />
      </svg>
      <div aria-live="polite" className="mt-2 min-h-[6.5rem]">
        <p className="text-xs uppercase tracking-[0.16em] text-rp-stone">{cur.trade}</p>
        <p className="mt-1 text-lg font-medium">{cur.name}</p>
        <p className="mt-1 text-sm text-rp-stone">{cur.text}</p>
      </div>
    </div>
  );
}
