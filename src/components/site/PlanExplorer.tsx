"use client";

import { useState } from "react";
import { DOORS, ROOMS, WALLS, WINDOWS, type RoomId } from "./data";

type Mode = "existant" | "travaux" | "projet";

const MODES: { id: Mode; label: string; hint: string }[] = [
  { id: "existant", label: "Existant", hint: "Le relevé de l'appartement tel que nous le trouvons." },
  { id: "travaux", label: "Travaux", hint: "En jaune, ce qui est démoli. En rouge, ce qui est construit." },
  { id: "projet", label: "Projet", hint: "Le plan fini, meublé. Touchez une pièce pour voir les travaux." },
];

const INK = "#14171c";

export default function PlanExplorer() {
  const [mode, setMode] = useState<Mode>("projet");
  const [roomId, setRoomId] = useState<RoomId>("sejour");
  const room = ROOMS.find((r) => r.id === roomId)!;

  const wallStyle = (kind: string) => {
    if (kind === "demo") {
      if (mode === "existant") return { stroke: INK, opacity: 1, dash: undefined };
      if (mode === "travaux") return { stroke: "#d9a400", opacity: 1, dash: "10 7" };
      return { stroke: INK, opacity: 0, dash: undefined };
    }
    if (kind === "new") {
      if (mode === "existant") return { stroke: INK, opacity: 0, dash: undefined };
      if (mode === "travaux") return { stroke: "#c8372d", opacity: 1, dash: undefined };
      return { stroke: INK, opacity: 1, dash: undefined };
    }
    return { stroke: INK, opacity: 1, dash: undefined };
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
      <div>
        <div role="tablist" aria-label="État du plan" className="inline-flex border border-rp-ink/20">
          {MODES.map((m) => (
            <button
              key={m.id}
              role="tab"
              type="button"
              aria-selected={mode === m.id}
              onClick={() => setMode(m.id)}
              className={`px-4 py-2.5 text-[13px] uppercase tracking-[0.14em] transition sm:px-6 ${
                mode === m.id ? "bg-rp-ink text-rp-paper" : "hover:bg-rp-ink/5"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <p className="mt-3 min-h-[2.5rem] text-sm text-rp-stone">{MODES.find((m) => m.id === mode)!.hint}</p>

        <div className="rp-grid-light mt-2 border border-rp-ink/15 bg-white/50 p-3 sm:p-6">
          <svg viewBox="0 0 600 420" className="h-auto w-full select-none" role="group" aria-label="Plan interactif de l'appartement">
            {/* rooms */}
            {ROOMS.map((r) => {
              const active = r.id === roomId;
              return (
                <g
                  key={r.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={active}
                  aria-label={`${r.name}, ${r.area}`}
                  onClick={() => setRoomId(r.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setRoomId(r.id);
                    }
                  }}
                  className="group cursor-pointer outline-none"
                >
                  <rect
                    x={r.x} y={r.y} width={r.w} height={r.h}
                    fill="#b8935a"
                    className={`transition-[fill-opacity] duration-300 ${
                      active ? "[fill-opacity:.28]" : "[fill-opacity:0] group-hover:[fill-opacity:.1] group-focus-visible:[fill-opacity:.16]"
                    }`}
                  />
                  <text
                    x={r.lx} y={r.ly}
                    textAnchor="middle" fontSize={13} letterSpacing={2.5}
                    fill={INK} fontWeight={active ? 600 : 400}
                    style={{ textTransform: "uppercase" }}
                  >
                    {r.name}
                  </text>
                  <text x={r.lx} y={r.ly + 17} textAnchor="middle" fontSize={11} fill="#7d766b">
                    {r.area}
                  </text>
                </g>
              );
            })}

            {/* furniture — project only */}
            <g
              fill="none" stroke={INK} strokeWidth={1.1}
              className="pointer-events-none transition-opacity duration-500"
              opacity={mode === "projet" ? 0.55 : 0}
            >
              {/* séjour: sofa, table basse, table */}
              <path d="M40 40H170V85H85V150H40Z" />
              <rect x={105} y={100} width={50} height={30} rx={3} />
              <rect x={190} y={170} width={90} height={46} rx={3} />
              {/* cuisine: linéaire + îlot */}
              <rect x={546} y={28} width={28} height={214} />
              <circle cx={560} cy={80} r={7} /><circle cx={560} cy={102} r={7} />
              <rect x={551} y={160} width={18} height={30} rx={3} />
              <rect x={385} y={60} width={100} height={44} rx={3} />
              {/* chambre: dressing + lit */}
              <rect x={28} y={256} width={190} height={20} />
              <path d="M75 256V276M122 256V276M170 256V276" />
              <rect x={118} y={306} width={92} height={86} rx={4} />
              <rect x={124} y={368} width={37} height={18} rx={3} /><rect x={167} y={368} width={37} height={18} rx={3} />
              {/* salle de bain: douche + vasque */}
              <rect x={506} y={256} width={68} height={80} />
              <path d="M506 256L574 336M574 256L506 336" opacity={0.5} />
              <rect x={412} y={256} width={76} height={22} rx={3} />
              <ellipse cx={450} cy={267} rx={14} ry={7} />
            </g>

            {/* windows */}
            <g className="pointer-events-none">
              {WINDOWS.map((w, n) => (
                <g key={n}>
                  <line x1={w.x1} y1={w.y1} x2={w.x2} y2={w.y2} stroke="#fff" strokeWidth={8} />
                  <line x1={w.x1} y1={w.y1} x2={w.x2} y2={w.y2} stroke={INK} strokeWidth={8} opacity={0.18} />
                  <line x1={w.x1} y1={w.y1} x2={w.x2} y2={w.y2} stroke={INK} strokeWidth={1.4} />
                </g>
              ))}
              {DOORS.map((d, n) => (
                <path key={n} d={d} fill="none" stroke={INK} strokeWidth={1.1} opacity={0.9} />
              ))}
              {WALLS.map((w, n) => {
                const s = wallStyle(w.kind);
                return (
                  <line
                    key={n}
                    x1={w.x1} y1={w.y1} x2={w.x2} y2={w.y2}
                    stroke={s.stroke}
                    strokeWidth={w.outer ? 8 : 5}
                    strokeDasharray={s.dash}
                    strokeLinecap={s.dash ? "butt" : "square"}
                    opacity={s.opacity}
                    className="transition-[opacity,stroke] duration-500"
                  />
                );
              })}
            </g>
          </svg>

          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-rp-stone">
            <span className="flex items-center gap-2"><i className="block h-1 w-6 bg-rp-ink" />Conservé</span>
            <span className="flex items-center gap-2"><i className="block h-1 w-6 bg-[#d9a400]" />Démoli</span>
            <span className="flex items-center gap-2"><i className="block h-1 w-6 bg-[#c8372d]" />Construit</span>
            <span className="ml-auto">Appartement type · 85 m² · éch. 1:50</span>
          </div>
        </div>
      </div>

      <div aria-live="polite" className="lg:pt-[4.6rem]">
        <div className="flex flex-wrap gap-2 lg:hidden">
          {ROOMS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRoomId(r.id)}
              className={`border px-3 py-1.5 text-xs uppercase tracking-[0.12em] ${
                r.id === roomId ? "border-rp-ink bg-rp-ink text-rp-paper" : "border-rp-ink/25"
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-rp-brass lg:mt-0">{room.area}</p>
        <h3 className="mt-1 font-display text-4xl sm:text-5xl">{room.name}</h3>
        <p className="mt-3 max-w-md text-rp-stone">{room.intro}</p>
        <ol className="mt-6 border-t border-rp-ink/15">
          {room.works.map(([name, text], n) => (
            <li key={name} className="flex gap-4 border-b border-rp-ink/15 py-4">
              <span className="font-display text-xl text-rp-brass">{String(n + 1).padStart(2, "0")}</span>
              <span>
                <span className="block font-medium">{name}</span>
                <span className="block text-sm text-rp-stone">{text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
