"use client";

import { useEffect, useState } from "react";
import { CONTACT } from "./data";

const LINKS = [
  ["#plan", "Le plan"],
  ["#prestations", "Prestations"],
  ["#estimation", "Estimation"],
  ["#realisations", "Réalisations"],
  ["#equipe", "Équipe"],
  ["#showroom", "Showroom"],
];

export default function SiteNav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-rp-paper transition-colors duration-300 ${
        solid || open ? "bg-rp-navy/95 backdrop-blur shadow-[0_1px_0_rgba(156,195,230,.15)]" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#top" className="font-display text-2xl tracking-[0.18em]">
          RENOV <span className="text-rp-brass">PRO</span>
        </a>
        <nav className="hidden items-center gap-7 text-[13px] uppercase tracking-[0.14em] lg:flex">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="opacity-80 transition hover:text-rp-brass hover:opacity-100">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden border border-rp-brass px-4 py-2 text-[13px] uppercase tracking-[0.14em] text-rp-brass transition hover:bg-rp-brass hover:text-rp-navy sm:block"
          >
            Demander un devis
          </a>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center lg:hidden"
          >
            <span className="relative block h-3 w-6">
              <span className={`absolute left-0 h-px w-6 bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-6 bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/10 px-5 pb-6 pt-3 lg:hidden">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-2.5 font-display text-2xl">
              {label}
            </a>
          ))}
          <a href={CONTACT.phoneMobileHref} className="mt-3 text-rp-brass">
            {CONTACT.phoneMobile}
          </a>
        </nav>
      )}
    </header>
  );
}
