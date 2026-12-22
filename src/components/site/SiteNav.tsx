"use client";

import { useEffect, useState } from "react";
import { CONTACT } from "./data";

const LINKS = [
  ["#apropos", "À propos"],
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
    <header className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${solid || open ? "bg-rp-night/95 backdrop-blur" : ""}`}>
      <div className="flex h-[72px] items-center justify-between px-5 lg:px-[6vw]">
        <a href="#top" aria-label="Renov PRO — accueil">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/site/logo.png" alt="Renov PRO — Toujours à vos côtés" className="h-[62px] w-auto invert" />
        </a>
        <nav className="hidden items-center gap-7 text-[13px] font-semibold lg:flex">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="opacity-80 transition hover:text-rp-clay hover:opacity-100">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <a href={CONTACT.phoneFixedHref} className="hidden text-sm font-bold xl:block">
            {CONTACT.phoneFixed}
          </a>
          <span className="hidden sm:block">
            <a href="#contact" className="rp-btn !py-2.5">
              Nous contacter
            </a>
          </span>
          <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="grid h-10 w-10 place-items-center lg:hidden">
            <span className="relative block h-3 w-6">
              <span className={`absolute left-0 h-0.5 w-6 bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-0.5 w-6 bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-white/10 px-5 pb-6 pt-2 lg:hidden">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="border-b border-white/10 py-3.5 text-lg font-bold">
              {label}
            </a>
          ))}
          <a href={CONTACT.phoneFixedHref} className="mt-4 font-bold text-rp-clay">
            {CONTACT.phoneFixed}
          </a>
        </nav>
      )}
    </header>
  );
}
