"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT } from "./data";
import { PAGES } from "./nav";

export default function SiteNav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const path = usePathname() ?? "";

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 300);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-white transition-[transform,background-color] duration-300 ${solid || open ? "bg-rp-night/95 backdrop-blur" : ""} ${hidden && !open ? "-translate-y-full" : ""}`}>
      <div className="flex h-[72px] items-center justify-between px-5 lg:px-[6vw]">
        <Link href="/site" aria-label="Renov PRO — accueil">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/site/logo.png" alt="Renov PRO — Toujours à vos côtés" className="h-[62px] w-auto invert" />
        </Link>
        <nav className="hidden items-center gap-7 text-[13px] font-semibold lg:flex">
          {PAGES.map(([href, label]) => {
            const on = path.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={on ? "page" : undefined}
                className={`border-b-2 py-1 transition hover:text-rp-clay ${on ? "border-rp-clay text-rp-clay" : "border-transparent opacity-80 hover:opacity-100"}`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-5">
          <a href={CONTACT.phoneFixedHref} className="hidden text-sm font-bold xl:block">
            {CONTACT.phoneFixed}
          </a>
          <span className="hidden sm:block">
            <Link href="/site/contact" className="rp-btn !py-2.5">
              Nous contacter
            </Link>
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
          {[...PAGES, ["/site/contact", "Contact"]].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`border-b border-white/10 py-3.5 text-lg font-bold ${path.startsWith(href) ? "text-rp-clay" : ""}`}
            >
              {label}
            </Link>
          ))}
          <a href={CONTACT.phoneFixedHref} className="mt-4 font-bold text-rp-clay">
            {CONTACT.phoneFixed}
          </a>
        </nav>
      )}
    </header>
  );
}
