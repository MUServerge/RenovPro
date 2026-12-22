"use client";

import { useEffect, useState } from "react";
import { CONTACT } from "./data";

const LINKS = [
  ["#prestations", "Prestations"],
  ["#realisations", "Réalisations"],
  ["#estimation", "Estimation"],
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
      className={`fixed inset-x-0 top-0 z-50 text-rp-bone transition-colors duration-300 ${
        solid || open ? "bg-rp-night/85 backdrop-blur-md" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#top" className="font-display text-xl font-semibold tracking-[-0.01em]">
          Renov <span className="font-serif text-2xl font-normal italic text-rp-clay">PRO</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm lg:flex">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="opacity-80 transition hover:text-rp-clay hover:opacity-100">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-rp-bone px-5 py-2 text-sm font-medium text-rp-night transition hover:bg-rp-clay sm:block"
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
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-2.5 font-display text-3xl font-semibold">
              {label}
            </a>
          ))}
          <a href={CONTACT.phoneMobileHref} className="mt-3 text-rp-clay">
            {CONTACT.phoneMobile}
          </a>
        </nav>
      )}
    </header>
  );
}
