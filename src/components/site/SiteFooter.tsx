/* eslint-disable @next/next/no-img-element */
import Link from "./Link";
import { CONTACT, SERVICES } from "./data";
import { PAGES } from "./nav";
import { getT } from "./i18n-server";

const h = "text-[11px] font-bold uppercase tracking-[0.2em] text-white/40";
const a = "transition hover:text-rp-clay";

export default async function SiteFooter() {
  const { t } = await getT();
  return (
    <footer className="rp-dark relative overflow-hidden">
      {/* contact band */}
      <div className="grid gap-8 border-b border-white/10 px-5 py-14 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:px-[6vw] lg:py-20">
        <div>
          <p className={h}>{t("Un projet de rénovation ?")}</p>
          <a href={CONTACT.phoneFixedHref} className={`mt-4 block text-[9vw] font-extrabold leading-none sm:text-6xl lg:text-[4.4vw] ${a}`}>
            {CONTACT.phoneFixed}
          </a>
          <a href={`mailto:${CONTACT.email}`} className={`mt-4 block break-all text-lg text-white/70 ${a}`}>
            {CONTACT.email}
          </a>
        </div>
        <div className="flex flex-wrap gap-4 lg:justify-end">
          <Link href="/site/contact" className="rp-btn">
            {t("Nous contacter")}
          </Link>
          <Link href="/site/estimation" className="rp-btn-line">
            {t("Estimer mon projet")}
          </Link>
        </div>
      </div>

      {/* columns */}
      <div className="grid gap-x-8 gap-y-12 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.5fr_1.2fr] lg:px-[6vw] lg:py-16">
        <div>
          <Link href="/site" aria-label={t("Renov PRO — accueil")}>
            <img src="/site/logo.png" alt="Renov PRO — Toujours à vos côtés" className="-ml-2 h-24 w-auto invert" />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            {t("Entreprise tous corps d'état. Construction et rénovation luxe et haut de gamme, à Paris, en région parisienne et dans tout l'Hexagone.")}
          </p>
        </div>

        <nav aria-label="Pages">
          <p className={h}>{t("Le site")}</p>
          <ul className="mt-5 space-y-3 font-semibold">
            {[["/site", "Accueil"], ...PAGES, ["/site/contact", "Contact"]].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className={a}>
                  {t(label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={h}>{t("Prestations")}</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-white/70">
            {SERVICES.map((s) => (
              <li key={s.name}>
                <Link href={`/site/prestations#${s.slug}`} className={a}>
                  {t(s.name)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={h}>Showroom</p>
          <address className="mt-5 text-sm not-italic leading-relaxed text-white/70">
            <a href={CONTACT.mapsHref} target="_blank" rel="noopener noreferrer" className={a}>
              155 rue du Président Roosevelt
              <br />
              78100 Saint-Germain-en-Laye
            </a>
          </address>
          <dl className="mt-4 text-sm">
            {CONTACT.hours.map(([d, h]) => (
              <div key={d} className="flex justify-between gap-4 border-t border-white/10 py-2">
                <dt className="text-white/60">{t(d)}</dt>
                <dd className="font-semibold tabular-nums">{t(h)}</dd>
              </div>
            ))}
          </dl>
          <a href={CONTACT.phoneMobileHref} className={`mt-4 block text-sm font-semibold ${a}`}>
            {CONTACT.phoneMobile}
          </a>
        </div>
      </div>

      {/* bottom line */}
      <div className="flex flex-col gap-4 border-t border-white/10 px-5 py-6 text-xs text-white/45 lg:flex-row lg:items-center lg:justify-between lg:px-[6vw]">
        <p>© {new Date().getFullYear()} Renov PRO — {t("Toujours à vos côtés")}</p>
        <p>
          {t("Maquette 3D d'illustration : « apartment floor plan » par")}{" "}
          <a href="https://sketchfab.com/3d-models/apartment-floor-plan-2e85bf66e2dd4d48b683d6843e040a2b" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
            SrMonteiro
          </a>
          , CC BY 4.0
        </p>
        <ul className="flex gap-6 font-semibold text-white/70">
          <li>
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className={a}>
              Instagram
            </a>
          </li>
          <li>
            <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" className={a}>
              Facebook
            </a>
          </li>
          <li>
            <Link href="/login" className={a}>
              {t("Espace équipe")}
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
