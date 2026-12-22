"use client";

import { CONTACT } from "./data";
import { useT } from "./useT";

const field =
  "w-full border-0 border-b border-white/25 bg-transparent px-0 py-3 text-white placeholder:text-white/35 focus:border-rp-clay focus:outline-none focus:ring-0";

// Opens the visitor's mail client with the message pre-filled.
export default function ContactForm() {
  const { t } = useT();
  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const body = `${f.get("message")}\n\n${f.get("name")}\n${f.get("phone")}\n${f.get("city")}`;
        window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
          `${t("Projet de rénovation")} — ${f.get("name")}`,
        )}&body=${encodeURIComponent(body)}`;
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-bold text-white/55">{t("Nom")}</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="text-xs font-bold text-white/55">{t("Téléphone")}</span>
          <input name="phone" type="tel" required autoComplete="tel" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="text-xs font-bold text-white/55">{t("Ville du chantier")}</span>
        <input name="city" className={field} />
      </label>
      <label className="block">
        <span className="text-xs font-bold text-white/55">{t("Votre projet")}</span>
        <textarea name="message" required rows={4} className={field} placeholder={t("Surface, pièces concernées, délais souhaités…")} />
      </label>
      <button
        type="submit"
        className="rp-btn"
      >
        {t("Envoyer ma demande")}
      </button>
    </form>
  );
}
