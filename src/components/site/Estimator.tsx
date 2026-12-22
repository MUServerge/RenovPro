"use client";

import { useMemo, useState } from "react";
import { CONTACT } from "./data";
import { useT } from "./useT";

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

const fmtIn = (locale: string) => (n: number) =>
  new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(Math.round(n / 500) * 500);

export default function Estimator() {
  const { t, lang } = useT();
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

  const fmt = fmtIn(lang === "en" ? "en-GB" : "fr-FR");
  const ht = t("€ HT");
  const optLabels = OPTIONS.filter((o) => opts.includes(o.id)).map((o) => t(o.label));
  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `${t("Demande de devis")} — ${t(bien)} ${surface} m²`,
  )}&body=${encodeURIComponent(
    `${t("Bonjour,")}\n\n${t("Je souhaite recevoir un devis détaillé pour le projet suivant :")}\n\n• ${t("Bien")} : ${t(bien)}\n• ${t("Surface")} : ${surface} m²\n• ${t("Niveau")} : ${t(lv.label)}\n• ${t("Postes")} : ${optLabels.join(", ") || "—"}\n• ${t("Estimation indicative du simulateur")} : ${fmt(lo)} – ${fmt(hi)} ${ht}\n\n${t("Adresse du chantier :")}\n${t("Téléphone :")}\n\n${t("Cordialement,")}`,
  )}`;

  const toggle = (id: string) =>
    setOpts((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));

  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
      <div className="space-y-9">
        <fieldset>
          <legend className="text-xs font-bold uppercase tracking-[0.14em] text-rp-mute">{t("Type de bien")}</legend>
          <div className="mt-3 inline-flex border-2 border-rp-ink/15">
            {(["Appartement", "Maison"] as const).map((b) => (
              <button
                key={b}
                type="button"
                aria-pressed={bien === b}
                onClick={() => setBien(b)}
                className={`px-6 py-2.5 text-sm transition ${bien === b ? "bg-rp-clay font-bold text-rp-night" : "hover:bg-rp-ink/5"}`}
              >
                {t(b)}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor="rp-surface" className="text-xs font-bold uppercase tracking-[0.14em] text-rp-mute">
              {t("Surface à rénover")}
            </label>
            <output htmlFor="rp-surface" className="text-5xl font-extrabold tabular-nums">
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
          <div className="mt-2 flex justify-between text-xs text-rp-ink/60">
            <span>15 m²</span>
            <span>300 m²</span>
          </div>
        </div>

        <fieldset>
          <legend className="text-xs font-bold uppercase tracking-[0.14em] text-rp-mute">{t("Niveau de rénovation")}</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {LEVELS.map((l) => (
              <button
                key={l.id}
                type="button"
                aria-pressed={level === l.id}
                onClick={() => setLevel(l.id)}
                className={`border-2 p-4 text-left transition ${
                  level === l.id ? "border-rp-clay bg-rp-clay/15" : "border-rp-ink/20 hover:border-rp-ink/50"
                }`}
              >
                <span className="block font-bold leading-snug">{t(l.label)}</span>
                <span className="mt-1 block text-sm opacity-70">{t(l.desc)}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xs font-bold uppercase tracking-[0.14em] text-rp-mute">{t("Postes à ajouter")}</legend>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {OPTIONS.map((o) => {
              const on = opts.includes(o.id);
              return (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(o.id)}
                  className={`border-2 px-4 py-2 text-sm font-semibold transition ${
                    on ? "border-rp-clay bg-rp-clay text-rp-night" : "border-rp-ink/15 hover:border-rp-ink/50"
                  }`}
                >
                  {on ? "✓ " : "+ "}
                  {t(o.label)}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <aside className="self-start border-[3px] border-rp-clay bg-white p-7 sm:p-10 lg:sticky lg:top-24">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-rp-mute">{t("Estimation indicative")}</p>
        <p aria-live="polite" className="mt-4 text-[9.5vw] font-extrabold leading-none tabular-nums sm:text-5xl lg:text-[3.1vw]">
          {fmt(lo)} <span className="text-rp-blush">–</span> {fmt(hi)} <span className="text-2xl">{ht}</span>
        </p>
        <dl className="mt-7 space-y-2 border-t border-rp-ink/10 pt-5 text-sm">
          <div className="flex justify-between gap-4"><dt className="text-rp-mute">{t("Bien")}</dt><dd>{t(bien)} · {surface} m²</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-rp-mute">{t("Niveau")}</dt><dd className="text-right">{t(lv.label)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-rp-mute">{t("Postes")}</dt><dd className="text-right">{optLabels.join(", ") || "—"}</dd></div>
        </dl>
        <a
          href={mailto}
          className="rp-btn mt-7 !block text-center"
        >
          {t("Recevoir un devis précis")}
        </a>
        <p className="mt-4 text-xs leading-relaxed text-rp-mute">
          {t("Fourchette donnée à titre indicatif, sans valeur contractuelle. Seule une visite sur place permet d'établir un devis détaillé.")}
        </p>
      </aside>
    </div>
  );
}
