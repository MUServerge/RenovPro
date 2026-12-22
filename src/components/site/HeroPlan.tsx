import { DOORS, WALLS, WINDOWS } from "./data";

// The apartment plan from the "Le plan" section, drawn stroke by stroke.
export default function HeroPlan() {
  const walls = WALLS.filter((w) => w.kind !== "new");
  return (
    <svg viewBox="-40 -40 660 500" className="h-auto w-full" role="img" aria-label="Plan d'un appartement dessiné au trait">
      <g fill="none" stroke="#9cc3e6" strokeLinecap="square">
        {walls.map((w, n) => (
          <line
            key={n}
            x1={w.x1} y1={w.y1} x2={w.x2} y2={w.y2}
            pathLength={1}
            strokeWidth={w.outer ? 7 : 4}
            className="rp-draw"
            style={{ animationDelay: `${0.25 + n * 0.09}s` }}
          />
        ))}
        {WINDOWS.map((w, n) => (
          <line
            key={n}
            x1={w.x1} y1={w.y1} x2={w.x2} y2={w.y2}
            pathLength={1}
            strokeWidth={2}
            className="rp-draw"
            style={{ animationDelay: `${1.9 + n * 0.1}s` }}
          />
        ))}
        {DOORS.map((d, n) => (
          <path
            key={n}
            d={d}
            pathLength={1}
            strokeWidth={1.2}
            className="rp-draw"
            style={{ animationDelay: `${2.2 + n * 0.1}s` }}
          />
        ))}
      </g>

      {/* dimension lines */}
      <g className="rp-fade" style={{ animationDelay: "2.7s" }} stroke="#b8935a" strokeWidth={1} fill="#b8935a">
        <path d="M20 -14H580M20 -20V-8M580 -20V-8M-14 20V400M-20 20H-8M-20 400H-8" fill="none" />
        <text x={300} y={-22} textAnchor="middle" fontSize={13} stroke="none" letterSpacing={2}>
          11,20 m
        </text>
        <text x={-22} y={210} textAnchor="middle" fontSize={13} stroke="none" letterSpacing={2} transform="rotate(-90 -22 210)">
          7,60 m
        </text>
      </g>

      {/* room labels */}
      <g className="rp-fade" style={{ animationDelay: "3s" }} fill="#9cc3e6" fontSize={12} letterSpacing={3} textAnchor="middle" opacity={0.75}>
        <text x={180} y={140}>SÉJOUR</text>
        <text x={460} y={140}>CUISINE</text>
        <text x={140} y={330}>CHAMBRE</text>
        <text x={330} y={300}>ENTRÉE</text>
        <text x={490} y={370}>BAIN</text>
      </g>

      {/* title block */}
      <g className="rp-fade" style={{ animationDelay: "3.2s" }}>
        <rect x={350} y={418} width={230} height={36} fill="none" stroke="#9cc3e6" strokeWidth={1} opacity={0.6} />
        <path d="M497 418V454" stroke="#9cc3e6" strokeWidth={1} opacity={0.6} />
        <text x={360} y={433} fontSize={9} fill="#9cc3e6" letterSpacing={1.5}>RENOV PRO · PLAN 01</text>
        <text x={360} y={447} fontSize={9} fill="#9cc3e6" opacity={0.7} letterSpacing={1.5}>ÉTAT EXISTANT</text>
        <text x={505} y={441} fontSize={11} fill="#b8935a" letterSpacing={1.5}>ÉCH. 1:50</text>
      </g>
    </svg>
  );
}
