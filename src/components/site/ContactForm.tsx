"use client";

import { CONTACT } from "./data";

const field =
  "w-full border-0 border-b border-white/25 bg-transparent px-0 py-3 text-rp-paper placeholder:text-rp-line/50 focus:border-rp-brass focus:outline-none focus:ring-0";

// Opens the visitor's mail client with the message pre-filled.
export default function ContactForm() {
  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const body = `${f.get("message")}\n\n${f.get("name")}\n${f.get("phone")}\n${f.get("city")}`;
        window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
          `Projet de rénovation — ${f.get("name")}`,
        )}&body=${encodeURIComponent(body)}`;
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs uppercase tracking-[0.16em] text-rp-line/80">Nom</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="text-xs uppercase tracking-[0.16em] text-rp-line/80">Téléphone</span>
          <input name="phone" type="tel" required autoComplete="tel" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="text-xs uppercase tracking-[0.16em] text-rp-line/80">Ville du chantier</span>
        <input name="city" className={field} />
      </label>
      <label className="block">
        <span className="text-xs uppercase tracking-[0.16em] text-rp-line/80">Votre projet</span>
        <textarea name="message" required rows={4} className={field} placeholder="Surface, pièces concernées, délais souhaités…" />
      </label>
      <button
        type="submit"
        className="bg-rp-brass px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.14em] text-rp-navy transition hover:bg-rp-paper"
      >
        Envoyer ma demande
      </button>
    </form>
  );
}
