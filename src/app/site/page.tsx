/* eslint-disable @next/next/no-img-element */
import ContactForm from "@/components/site/ContactForm";
import Estimator from "@/components/site/Estimator";
import Parallax from "@/components/site/Parallax";
import ProjectsRail from "@/components/site/ProjectsRail";
import Reveal from "@/components/site/Reveal";
import Services from "@/components/site/Services";
import SiteNav from "@/components/site/SiteNav";
import Story from "@/components/site/Story";
import { CONTACT, TEAM } from "@/components/site/data";

const pad = "relative overflow-hidden px-5 py-20 sm:py-28 lg:px-[6vw]";

// Section title: yellow dash + bold title over a huge faded word.
function Head({ ghost, title, children }: { ghost: string; title: string; children?: React.ReactNode }) {
  return (
    <Reveal className="relative mb-12 pt-6 lg:mb-16 lg:pt-10">
      <span className="rp-ghost">{ghost}</span>
      <h2 className="relative flex items-center gap-4 text-3xl font-extrabold sm:text-4xl lg:text-[2.6vw]">
        <span className="h-1 w-10 shrink-0 bg-rp-clay" />
        {title}
      </h2>
      {children && <p className="relative mt-4 max-w-2xl pl-14 text-lg text-rp-mute">{children}</p>}
    </Reveal>
  );
}
const Rail = ({ label }: { label: string }) => (
  <div className="rp-rail hidden lg:block" aria-hidden>
    <span>{label}</span>
  </div>
);

const SITE_SHOTS = [
  ["ch-1", "Peinture au pistolet"],
  ["ch-2", "Électricité"],
  ["ch-4", "Menuiserie intérieure"],
  ["ch-5", "Parquet"],
  ["ch-7", "Livraison"],
  ["ch-3", "Électricité"],
  ["ch-9", "Parquet"],
  ["ch-6", "Menuiserie"],
  ["ch-8", "Peinture et enduit"],
  ["ch-10", "Éclairage"],
];

export default function SitePage() {
  return (
    <>
      <SiteNav />
      <Story />

      {/* ---------- à propos ---------- */}
      <section id="apropos" className={`${pad} bg-white`}>
        <Rail label="À propos de nous" />
        <Head ghost="À propos" title="À propos de nous" />
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-[6vw]">
          <Reveal className="space-y-5 text-lg leading-relaxed text-rp-ink/80">
            <p>
              Passionnés de la construction et de la décoration, nous avons réuni des artisans qualifiés qui représentent
              aujourd&apos;hui <strong className="text-rp-ink">Renov PRO</strong>.
            </p>
            <p>
              Notre équipe d&apos;artisans du bâtiment qualifiés saura transformer votre vision en structure tangible. Basés à
              Paris, nous réalisons des travaux en région parisienne mais aussi dans tout l&apos;Hexagone.
            </p>
            <p>
              Renov PRO toujours à vos côtés. Notre entreprise est fière de la qualité du travail fourni, de ses tarifs
              compétitifs et de sa capacité à fournir d&apos;excellents résultats dans les délais.
            </p>
            <div className="!mt-9 border-[3px] border-rp-clay p-6 sm:p-8">
              <p className="font-bold text-rp-ink">
                Notre travail ne consiste pas uniquement à réaliser des travaux, mais aussi à bien vous connaître.
              </p>
              <ul className="mt-4 space-y-2 text-base">
                {["Qui êtes-vous ?", "Que cherchez-vous ?", "Comment pouvons-nous vous être utiles ?"].map((q) => (
                  <li key={q} className="flex items-center gap-3">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-rp-blush" />
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120} className="relative pb-16 pr-10 sm:pr-20">
            <div className="rp-zoom">
              <img src="/site/in-1.jpg" alt="Cuisine sur mesure réalisée par Renov PRO" loading="lazy" className="w-full" />
            </div>
            <Parallax speed={50} className="absolute bottom-0 right-0 w-[45%]">
              <img src="/site/in-2.jpg" alt="Parquet et bibliothèque sur mesure" loading="lazy" className="w-full border-[6px] border-white shadow-xl" />
            </Parallax>
          </Reveal>
        </div>
      </section>

      {/* ---------- prestations ---------- */}
      <section id="prestations" className={`${pad} bg-rp-cream`}>
        <Rail label="Prestations intérieures" />
        <Head ghost="Prestations" title="Nos prestations">
          Veuillez faire connaissance avec les travaux d&apos;intérieur que nous réalisons.
        </Head>
        <Services />
      </section>

      {/* ---------- réalisations ---------- */}
      <section id="realisations" className="rp-dark relative py-20 lg:py-0">
        <ProjectsRail />
      </section>

      {/* ---------- chantier ---------- */}
      <section className={`${pad} bg-white`}>
        <Rail label="Sur le chantier" />
        <Head ghost="Chantier" title="Sur le chantier" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {SITE_SHOTS.map(([img, cap], n) => (
            <Reveal key={img} delay={(n % 5) * 70}>
              <figure className="rp-zoom relative aspect-[3/4]">
                <img src={`/site/${img}.jpg`} alt={cap} loading="lazy" className="h-full w-full object-cover" />
                <figcaption className="absolute bottom-0 left-0 bg-white px-3 py-1.5 text-xs font-bold">{cap}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center">
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="font-bold underline decoration-rp-clay decoration-2 underline-offset-4 hover:text-rp-blush">
            Plus de photos sur notre page Instagram
          </a>
        </p>
      </section>

      {/* ---------- estimation ---------- */}
      <section id="estimation" className={`${pad} bg-rp-cream`}>
        <Rail label="Estimation" />
        <Head ghost="Budget" title="Estimez votre projet" />
        <Reveal>
          <Estimator />
        </Reveal>
      </section>

      {/* ---------- avis ---------- */}
      <section className={`${pad} bg-white`}>
        <Rail label="Avis clients" />
        <Head ghost="Avis" title="Avis clients" />
        <Reveal className="mx-auto max-w-4xl border-[3px] border-rp-clay p-7 sm:p-12">
          <p className="text-sm font-bold text-rp-mute">Avis Google</p>
          <blockquote className="mt-4 space-y-4 text-lg leading-relaxed text-rp-ink/85">
            <p>
              Pour la rénovation de mon appartement parisien (7 mois de travaux), ce fut un réel plaisir de travailler avec
              les équipes de RenovPro.
            </p>
            <p className="text-xl font-bold text-rp-ink">
              Le devis est précis et détaillé. Les travaux sont réalisés avec soin et les finitions sont parfaites.
            </p>
            <p>
              Ce fut aussi très appréciable de pouvoir compter sur l&apos;équipe pour avoir des conseils honnêtes (privilégiant
              l&apos;aspect pratique et esthétique). La communication était très fluide et tout s&apos;est vraiment super bien
              passé.
            </p>
          </blockquote>
          <p className="mt-6 flex items-center gap-3 font-extrabold">
            <span className="h-1 w-8 bg-rp-clay" />
            Nils
          </p>
        </Reveal>
      </section>

      {/* ---------- équipe ---------- */}
      <section id="equipe" className={`${pad} bg-rp-cream`}>
        <Rail label="L'équipe Renov PRO" />
        <Head ghost="Équipe" title="L'équipe Renov PRO">
          Permettez-nous de nous présenter.
        </Head>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-4 lg:gap-x-[2vw]">
          {TEAM.map((m, n) => (
            <li key={n}>
              <Reveal delay={(n % 4) * 80}>
                <div className="rp-zoom aspect-[4/5] bg-white">
                  <img src={`/site/team-${n + 1}.jpg`} alt={`${m.name}, ${m.role}`} loading="lazy" className="h-full w-full object-cover grayscale" />
                </div>
                <p className="mt-4 border-l-4 border-rp-clay pl-3 text-xl font-extrabold">{m.name}</p>
                <p className="pl-4 text-sm text-rp-mute">{m.role}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- showroom ---------- */}
      <section id="showroom" className={`${pad} bg-white`}>
        <Rail label="Showroom" />
        <Head ghost="Showroom" title="Découvrez le showroom Renov PRO">
          Un espace pensé pour imaginer, comparer et concevoir des intérieurs haut de gamme sur mesure.
        </Head>
        <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-[5vw]">
          <Reveal className="rp-zoom">
            <img src="/site/show-1.jpg" alt="Façade du showroom Renov PRO" loading="lazy" className="w-full" />
          </Reveal>
          <Reveal delay={120}>
            <p className="text-lg leading-relaxed text-rp-ink/80">
              Découvrez un espace dédié aux matériaux haut de gamme, à l&apos;inspiration et à l&apos;accompagnement personnalisé
              pour vos rénovations.
            </p>
            <ul className="mt-6 space-y-2 font-bold">
              {["Matières & détails", "Conception personnalisée", "Signature Renov PRO"].map((x) => (
                <li key={x} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-rp-blush" />
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-[3px] border-rp-clay p-6">
              <p className="font-extrabold">{CONTACT.address}</p>
              <dl className="mt-4">
                {CONTACT.hours.map(([d, h]) => (
                  <div key={d} className="flex justify-between border-t border-rp-ink/10 py-2.5">
                    <dt>{d}</dt>
                    <dd className="font-bold tabular-nums">{h}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <a href={CONTACT.mapsHref} target="_blank" rel="noopener noreferrer" className="rp-btn mt-7">
              Voir l&apos;itinéraire
            </a>
          </Reveal>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-3 lg:mt-14 lg:gap-4">
          {["show-2", "show-3", "show-4"].map((img, n) => (
            <Reveal key={img} delay={n * 100} className="rp-zoom aspect-[4/3]">
              <img src={`/site/${img}.jpg`} alt="Intérieur du showroom Renov PRO" loading="lazy" className="h-full w-full object-cover" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- contact ---------- */}
      <section id="contact" className={`${pad} rp-dark !pb-8`}>
        <Rail label="Contact" />
        <Head ghost="Contact" title="Nous contacter" />
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-[8vw]">
          <Reveal>
            <p className="max-w-md text-lg text-white/70">
              Nous aimerions être à votre écoute. Basés à Paris, nous réalisons des travaux en région parisienne mais aussi
              dans tout l&apos;Hexagone.
            </p>
            <div className="mt-8 space-y-1">
              {[
                [CONTACT.phoneFixedHref, CONTACT.phoneFixed],
                [CONTACT.phoneMobileHref, CONTACT.phoneMobile],
              ].map(([href, label]) => (
                <a key={href} href={href} className="block text-3xl font-extrabold transition hover:text-rp-clay sm:text-4xl">
                  {label}
                </a>
              ))}
              <a href={`mailto:${CONTACT.email}`} className="block break-all pt-3 text-lg text-rp-clay underline-offset-4 hover:underline">
                {CONTACT.email}
              </a>
            </div>
            <p className="mt-8 flex gap-5 text-sm font-bold">
              {[
                [CONTACT.instagram, "Instagram"],
                [CONTACT.facebook, "Facebook"],
              ].map(([href, label]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-rp-clay decoration-2 underline-offset-4 hover:text-rp-clay">
                  {label}
                </a>
              ))}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ContactForm />
          </Reveal>
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/50">
          <img src="/site/logo.png" alt="Renov PRO" className="h-12 w-auto opacity-80 invert" />
          <p>© {new Date().getFullYear()} Renov PRO</p>
          <a href="/login" className="hover:text-white">
            Espace équipe
          </a>
        </footer>
        <p className="mt-4 text-xs text-white/35">
          Maquette 3D d&apos;illustration : «&nbsp;apartment floor plan&nbsp;» par{" "}
          <a href="https://sketchfab.com/3d-models/apartment-floor-plan-2e85bf66e2dd4d48b683d6843e040a2b" target="_blank" rel="noopener noreferrer" className="underline">
            SrMonteiro
          </a>{" "}
          (Sketchfab), licence CC BY 4.0.
        </p>
      </section>
    </>
  );
}
