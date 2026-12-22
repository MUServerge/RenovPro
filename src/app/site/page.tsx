/* eslint-disable @next/next/no-img-element */
import ContactForm from "@/components/site/ContactForm";
import Estimator from "@/components/site/Estimator";
import Parallax from "@/components/site/Parallax";
import ProjectsRail from "@/components/site/ProjectsRail";
import Reveal from "@/components/site/Reveal";
import ScrollText from "@/components/site/ScrollText";
import Services from "@/components/site/Services";
import SiteNav from "@/components/site/SiteNav";
import Story from "@/components/site/Story";
import { CONTACT, SERVICES, TEAM } from "@/components/site/data";

const pad = "px-5 lg:px-[6vw]";
const h2 = "font-display text-[11vw] font-semibold leading-[0.92] tracking-[-0.03em] sm:text-6xl lg:text-[5vw]";
const accent = "font-serif font-normal italic text-rp-clay";

const SITE_SHOTS = [
  ["ch-1", "Peinture au pistolet"],
  ["ch-2", "Réseaux électriques"],
  ["ch-4", "Pose d'un dressing"],
  ["ch-5", "Parquet en cours de pose"],
  ["ch-7", "Livraison des matériaux"],
  ["ch-3", "Pose d'une applique"],
  ["ch-9", "Tracé au laser"],
  ["ch-6", "Verrière extérieure"],
  ["ch-8", "Préparation des supports"],
  ["ch-10", "Luminaire sur mesure"],
];

export default function SitePage() {
  return (
    <>
      <SiteNav />
      <Story />

      {/* ---------- trades ticker ---------- */}
      <div className="relative z-10 -rotate-1 scale-[1.02] overflow-hidden bg-rp-clay py-4 text-rp-night" aria-hidden>
        <div className="rp-marquee" style={{ ["--rp-speed" as string]: "45s" }}>
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {SERVICES.map((s) => (
                <span key={s.name} className="flex items-center whitespace-nowrap font-display text-2xl font-semibold tracking-[-0.01em] sm:text-4xl">
                  {s.name}
                  <span className="mx-6 font-serif text-3xl italic sm:mx-10">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- manifesto ---------- */}
      <section className={`${pad} py-28 sm:py-40`}>
        <p className="mb-8 text-xs uppercase tracking-[0.26em] text-rp-clay">Renov PRO</p>
        <ScrollText
          className="max-w-[22ch] font-display text-[9.5vw] font-semibold leading-[1.02] tracking-[-0.03em] sm:max-w-[24ch] sm:text-6xl lg:text-[5.4vw]"
          text="Une entreprise tous corps d'état |in-1| spécialisée dans la construction et la rénovation haut de gamme. |in-2| Notre objectif : un service cinq-étoiles."
        />
      </section>

      {/* ---------- prestations ---------- */}
      <section id="prestations" className={`${pad} rounded-t-[2.5rem] bg-rp-cream py-20 text-rp-ink sm:py-28`}>
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-16">
          <h2 className={h2}>
            Tous les métiers,
            <br />
            <em className={accent}>une seule équipe.</em>
          </h2>
          <p className="max-w-sm text-lg text-rp-ink/70">
            Nous n&apos;utilisons que des matériaux de haute qualité, et chaque corps de métier est coordonné par le même
            conducteur de travaux.
          </p>
        </Reveal>
        <Services />
      </section>

      {/* ---------- réalisations ---------- */}
      <section id="realisations" className="bg-rp-night py-20 lg:py-0">
        <ProjectsRail />
      </section>

      {/* ---------- on site ---------- */}
      <section className="overflow-hidden bg-rp-night pb-24 pt-4 sm:pb-32 lg:pt-24">
        <Reveal className={`${pad} mb-10 flex flex-wrap items-end justify-between gap-4`}>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.02em] sm:text-5xl">
            Pendant ce temps, <em className={accent}>sur le chantier</em>
          </h2>
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="text-sm text-rp-bone/60 underline-offset-4 hover:text-rp-clay hover:underline">
            Plus de photos sur Instagram ↗
          </a>
        </Reveal>
        <div className="rp-marquee gap-5" style={{ ["--rp-speed" as string]: "70s" }}>
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 gap-5" aria-hidden={k === 1}>
              {SITE_SHOTS.map(([img, cap], n) => (
                <figure key={img} className={`relative h-[46vh] w-[34vh] shrink-0 overflow-hidden rounded-[1.4rem] ${n % 2 ? "mt-10" : ""}`}>
                  <img src={`/site/${img}.jpg`} alt={cap} loading="lazy" className="h-full w-full object-cover" />
                  <figcaption className="absolute bottom-3 left-3 rounded-full bg-rp-night/70 px-3 py-1 text-xs backdrop-blur">{cap}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- estimation ---------- */}
      <section id="estimation" className={`${pad} rounded-t-[2.5rem] bg-rp-cream py-20 text-rp-ink sm:py-28`}>
        <Reveal className="mb-12 lg:mb-16">
          <h2 className={h2}>
            Votre budget,
            <br />
            <em className={accent}>en trente secondes.</em>
          </h2>
        </Reveal>
        <Reveal>
          <Estimator />
        </Reveal>
      </section>

      {/* ---------- review ---------- */}
      <section className={`${pad} bg-rp-clay py-24 text-rp-night sm:py-36`}>
        <Reveal>
          <p className="text-xs uppercase tracking-[0.26em]">Avis Google</p>
          <blockquote className="mt-6 font-serif text-[11vw] leading-[0.98] tracking-[-0.01em] sm:text-7xl lg:text-[7vw]">
            « Le devis est précis et détaillé. <span className="opacity-50">[…]</span> <em>Les finitions sont parfaites.</em> »
          </blockquote>
          <p className="mt-8 text-lg">Nils — rénovation d&apos;un appartement parisien, sept mois de travaux</p>
        </Reveal>
      </section>

      {/* ---------- team ---------- */}
      <section id="equipe" className={`${pad} bg-rp-night py-24 sm:py-32`}>
        <Reveal className="mb-14">
          <h2 className={h2}>
            Les mains derrière
            <br />
            <em className={accent}>chaque chantier.</em>
          </h2>
        </Reveal>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4 lg:gap-x-[2vw]">
          {TEAM.map((m, n) => (
            <li key={n} className={n % 2 ? "sm:mt-14" : ""}>
              <Reveal delay={(n % 4) * 90} className="group">
                <div className="rp-wipe aspect-[4/5] overflow-hidden bg-rp-coal">
                  <img
                    src={`/site/team-${n + 1}.jpg`}
                    alt={`${m.name}, ${m.role}`}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 font-display text-2xl font-semibold tracking-[-0.01em]">{m.name}</p>
                <p className="text-sm text-rp-bone/55">{m.role}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- showroom ---------- */}
      <section id="showroom" className={`${pad} overflow-hidden rounded-t-[2.5rem] bg-rp-cream py-20 text-rp-ink sm:py-28`}>
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-[5vw]">
          <Reveal>
            <div className="rp-wipe overflow-hidden">
              <Parallax speed={-50}>
                <img src="/site/show-1.jpg" alt="Façade du showroom Renov PRO" loading="lazy" className="w-full scale-110" />
              </Parallax>
            </div>
          </Reveal>
          <Reveal>
            <p className="text-xs uppercase tracking-[0.26em] text-rp-clay">Showroom · Saint-Germain-en-Laye</p>
            <h2 className="mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-[-0.03em] lg:text-[4vw]">
              Un showroom pensé <em className={accent}>pour vos projets.</em>
            </h2>
            <ul className="mt-7 flex flex-wrap gap-2">
              {["Matières & détails", "Conception personnalisée", "Signature Renov PRO"].map((x) => (
                <li key={x} className="rounded-full border border-rp-ink/25 px-4 py-1.5 text-sm">
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xl">{CONTACT.address}</p>
            <dl className="mt-5 max-w-sm border-t border-rp-ink/15">
              {CONTACT.hours.map(([d, h]) => (
                <div key={d} className="flex justify-between border-b border-rp-ink/15 py-3">
                  <dt>{d}</dt>
                  <dd className="tabular-nums text-rp-ink/60">{h}</dd>
                </div>
              ))}
            </dl>
            <a
              href={CONTACT.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-block rounded-full bg-rp-ink px-7 py-3.5 font-medium text-rp-bone transition hover:bg-rp-clay hover:text-rp-night"
            >
              Voir l&apos;itinéraire ↗
            </a>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-3 lg:mt-20 lg:gap-[2vw]">
          {["show-2", "show-3", "show-4"].map((img, n) => (
            <Reveal key={img} delay={n * 120} className={n === 1 ? "sm:mt-12" : ""}>
              <div className="rp-wipe aspect-[4/3] overflow-hidden">
                <img src={`/site/${img}.jpg`} alt="Intérieur du showroom Renov PRO" loading="lazy" className="h-full w-full object-cover" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- contact ---------- */}
      <section id="contact" className={`${pad} bg-rp-night pb-10 pt-24 sm:pt-32`}>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-[8vw]">
          <Reveal>
            <h2 className={h2}>
              Parlons de
              <br />
              <em className={accent}>votre projet.</em>
            </h2>
            <p className="mt-6 max-w-md text-lg text-rp-bone/65">
              Basés à Paris, nous réalisons des travaux en région parisienne mais aussi dans tout l&apos;Hexagone.
            </p>
            <div className="mt-10 space-y-2">
              {[
                [CONTACT.phoneFixedHref, CONTACT.phoneFixed],
                [CONTACT.phoneMobileHref, CONTACT.phoneMobile],
              ].map(([href, label]) => (
                <a key={href} href={href} className="block font-display text-4xl font-semibold tracking-[-0.02em] transition hover:text-rp-clay sm:text-5xl">
                  {label}
                </a>
              ))}
              <a href={`mailto:${CONTACT.email}`} className="block break-all pt-3 text-lg text-rp-bone/70 underline-offset-4 hover:text-rp-clay hover:underline">
                {CONTACT.email}
              </a>
            </div>
            <p className="mt-8 flex gap-3 text-sm">
              {[
                [CONTACT.instagram, "Instagram"],
                [CONTACT.facebook, "Facebook"],
              ].map(([href, label]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-rp-bone/25 px-4 py-2 transition hover:border-rp-clay hover:text-rp-clay">
                  {label} ↗
                </a>
              ))}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ContactForm />
          </Reveal>
        </div>

        <footer className="mt-24">
          <p aria-hidden className="rp-outline select-none whitespace-nowrap text-center font-display text-[16.5vw] font-semibold leading-[0.8] tracking-[-0.04em]">
            Renov PRO
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rp-bone/15 pt-6 text-sm text-rp-bone/50">
            <p>© {new Date().getFullYear()} Renov PRO</p>
            <a href="/login" className="hover:text-rp-bone">
              Espace équipe
            </a>
          </div>
        </footer>
      </section>
    </>
  );
}
