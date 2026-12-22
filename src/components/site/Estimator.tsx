"use client";

import { useMemo, useState } from "react";
import { CONTACT } from "./data";

/*
 * Indicative price grid (€ HT). These are PLACEHOLDER market ranges —
 * replace with the company's own rates before going live.
 */
const LEVELS = [
  { id: "rafraichissement", label: "Rafraîchissement", desc: "Peinture, sols, petites reprises", min: 300, max: 600 },
  { id: "complete", label: "Rénovation complète", desc: "Tous corps d'état, redistribution", min: 900, max: 1500 },
  { id: "prestige", label: "Haut de gamme sur mesure", desc: "Matériaux nobles, agencements sur mesure", min: 1600, max: 2800 },
] as const;

const OPTIONS = [
  { id: "cuisine", label: "Cuisine", flat: [8000, 25000] },
  { id: "sdb", label: "Salle de bain", flat: [7000, 18000] },
  { id: "elec", label: "Électricité complète", perM2: [90, 140] },
  { id: "iso", label: "Isolation par l'intérieur", perM2: [60, 120] },
] as const;

const fmt = (n: number) =>
  new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(Math.round(n / 500) * 500);

export default function Estimator() {
  const [surface, setSurface] = useState(85);
  const [level, setLevel] = useState<(typeof LEVELS)[number]["id"]>("complete");
  const [bien, setBien] = useState<"Appartement" | "Maison">("Appartement");
  const [opts, setOpts] = useState<string[]>(["cuisine"]);

  const lv = LEVELS.find((l) => l.id === level)!;
  const [lo, hi] = useMemo(() => {
    let a = surface * lv.min;
    let b = surface * lv.max;
    for (const o of OPTIONS) {
      if (!opts.includes(o.id)) continue;
      if ("flat" in o) {
        a += o.flat[0];
        b += o.flat[1];
      } else {
        a += o.perM2[0] * surface;
        b += o.perM2[1] * surface;
      }
    }
    return [a, b];
  }, [surface, lv, opts]);

  const optLabels = OPTIONS.filter((o) => opts.includes(o.id)).map((o) => o.label);
  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `Demande de devis — ${bien} ${surface} m²`,
  )}&body=${encodeURIComponent(
    `Bonjour,\n\nJe souhaite recevoir un devis détaillé pour le projet suivant :\n\n• Bien : ${bien}\n• Surface : ${surface} m²\n• Niveau : ${lv.label}\n• Postes : ${optLabels.join(", ") || "—"}\n• Estimation indicative du simulateur : ${fmt(lo)} – ${fmt(hi)} € HT\n\nAdresse du chantier :\nTéléphone :\n\nCordialement,`,
  )}`;

  const toggle = (id: string) =>
    setOpts((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));

  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
      <div className="space-y-9">
        <fieldset>
          <legend className="text-xs uppercase tracking-[0.2em] text-rp-stone">Type de bien</legend>
          <div className="mt-3 inline-flex border border-rp-ink/20">
            {(["Appartement", "Maison"] as const).map((b) => (
              <button
                key={b}
                type="button"
                aria-pressed={bien === b}
                onClick={() => setBien(b)}
                className={`px-6 py-2.5 text-sm transition ${bien === b ? "bg-rp-ink text-rp-paper" : "hover:bg-rp-ink/5"}`}
              >
                {b}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor="rp-surface" className="text-xs uppercase tracking-[0.2em] text-rp-stone">
              Surface à rénover
            </label>
            <output htmlFor="rp-surface" className="font-display text-4xl tabular-nums">
              {surface} <span className="text-xl">m²</span>
            </output>
          </div>
          <input
            id="rp-surface"
            type="range"
            min={15}
            max={300}
            step={5}
            value={surface}
            onChange={(e) => setSurface(Number(e.target.value))}
            className="rp-range mt-5"
          />
          <div className="mt-2 flex justify-between text-xs text-rp-stone">
            <span>15 m²</span>
            <span>300 m²</span>
          </div>
        </div>

        <fieldset>
          <legend className="text-xs uppercase tracking-[0.2em] text-rp-stone">Niveau de rénovation</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {LEVELS.map((l) => (
              <button
                key={l.id}
                type="button"
                aria-pressed={level === l.id}
                onClick={() => setLevel(l.id)}
                className={`border p-4 text-left transition ${
                  level === l.id ? "border-rp-brass bg-rp-brass/10" : "border-rp-ink/20 hover:border-rp-ink/50"
                }`}
              >
                <span className="block font-medium leading-snug">{l.label}</span>
                <span className="mt-1 block text-sm text-rp-stone">{l.desc}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xs uppercase tracking-[0.2em] text-rp-stone">Postes à ajouter</legend>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {OPTIONS.map((o) => {
              const on = opts.includes(o.id);
              return (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(o.id)}
                  className={`border px-4 py-2 text-sm transition ${
                    on ? "border-rp-ink bg-rp-ink text-rp-paper" : "border-rp-ink/25 hover:border-rp-ink/60"
                  }`}
                >
                  {on ? "✓ " : "+ "}
                  {o.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <aside className="rp-grid self-start p-7 text-rp-paper sm:p-9 lg:sticky lg:top-24">
        <p className="text-xs uppercase tracking-[0.2em] text-rp-line">Estimation indicative</p>
        <p aria-live="polite" className="mt-4 font-display text-[2.6rem] leading-none tabular-nums sm:text-5xl">
          {fmt(lo)} – {fmt(hi)} <span className="text-2xl">€ HT</span>
        </p>
        <dl className="mt-7 space-y-2 border-t border-white/15 pt-5 text-sm">
          <div className="flex justify-between gap-4"><dt className="text-rp-line/80">Bien</dt><dd>{bien} · {surface} m²</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-rp-line/80">Niveau</dt><dd className="text-right">{lv.label}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-rp-line/80">Postes</dt><dd className="text-right">{optLabels.join(", ") || "—"}</dd></div>
        </dl>
        <a
          href={mailto}
          className="mt-7 block bg-rp-brass px-5 py-3.5 text-center text-[13px] font-medium uppercase tracking-[0.14em] text-rp-navy transition hover:bg-rp-paper"
        >
          Recevoir un devis précis
        </a>
        <p className="mt-4 text-xs leading-relaxed text-rp-line/70">
          Fourchette donnée à titre indicatif, sans valeur contractuelle. Seule une visite sur place permet d&apos;établir
          un devis détaillé.
        </p>
      </aside>
    </div>
  );
}
