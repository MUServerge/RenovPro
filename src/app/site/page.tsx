import ContactForm from "@/components/site/ContactForm";
import Estimator from "@/components/site/Estimator";
import HeroPlan from "@/components/site/HeroPlan";
import PlanExplorer from "@/components/site/PlanExplorer";
import Reveal from "@/components/site/Reveal";
import SiteNav from "@/components/site/SiteNav";
import WallSection from "@/components/site/WallSection";
import { CONTACT, PROJECTS, SERVICES, STEPS, TEAM } from "@/components/site/data";

function Heading({
  n,
  kicker,
  title,
  children,
  dark = false,
}: {
  n: string;
  kicker: string;
  title: string;
  children?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <Reveal className="mb-10 max-w-3xl sm:mb-14">
      <p className={`text-xs uppercase tracking-[0.24em] ${dark ? "text-rp-line" : "text-rp-stone"}`}>
        <span className="text-rp-brass">{n}</span> — {kicker}
      </p>
      <h2 className="mt-3 text-balance font-display text-4xl leading-[1.05] sm:text-6xl">{title}</h2>
      {children && (
        <p className={`mt-5 max-w-xl text-lg ${dark ? "text-rp-line/80" : "text-rp-stone"}`}>{children}</p>
      )}
    </Reveal>
  );
}

const wrap = "mx-auto max-w-7xl px-5 lg:px-8";

export default function SitePage() {
  return (
    <>
      <SiteNav />

      {/* ---------- Hero ---------- */}
      <section id="top" className="rp-grid relative overflow-hidden text-rp-paper">
        <div className={`${wrap} grid min-h-[100svh] items-center gap-8 pb-14 pt-24 lg:grid-cols-[1fr_1.05fr] lg:gap-12`}>
          <div>
            <p className="rp-fade text-xs uppercase tracking-[0.24em] text-rp-line" style={{ animationDelay: ".1s" }}>
              Entreprise tous corps d&apos;état · Paris et toute la France
            </p>
            <h1
              className="rp-fade mt-5 text-balance font-display text-[2.9rem] leading-[1.02] sm:text-7xl"
              style={{ animationDelay: ".25s" }}
            >
              Construction et rénovation <em className="text-rp-brass">haut de gamme</em>
            </h1>
            <p className="rp-fade mt-6 max-w-md text-lg text-rp-line/85" style={{ animationDelay: ".45s" }}>
              Notre objectif est de délivrer un service cinq-étoiles — du premier trait de plan à la dernière finition.
            </p>
            <div className="rp-fade mt-9 flex flex-wrap gap-3" style={{ animationDelay: ".65s" }}>
              <a
                href="#estimation"
                className="bg-rp-brass px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.14em] text-rp-navy transition hover:bg-rp-paper"
              >
                Estimer mon projet
              </a>
              <a
                href="#plan"
                className="border border-rp-line/50 px-7 py-3.5 text-[13px] uppercase tracking-[0.14em] transition hover:border-rp-paper"
              >
                Explorer le plan
              </a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-2xl">
            <HeroPlan />
          </div>
        </div>
      </section>

      {/* ---------- Plan ---------- */}
      <section id="plan" className="py-20 sm:py-28">
        <div className={wrap}>
          <Heading n="01" kicker="Le plan" title="Avant de casser un mur, nous le dessinons.">
            Voici une rénovation type, comme nous la présentons à nos clients : l&apos;existant, les travaux, puis le
            projet fini. Parcourez-la pièce par pièce.
          </Heading>
          <Reveal>
            <PlanExplorer />
          </Reveal>
        </div>
      </section>

      {/* ---------- Prestations ---------- */}
      <section id="prestations" className="border-y border-rp-ink/10 bg-rp-sand/50 py-20 sm:py-28">
        <div className={wrap}>
          <Heading n="02" kicker="Prestations intérieures" title="Tous les métiers, une seule équipe.">
            Nous n&apos;utilisons que des matériaux de haute qualité, et chaque corps de métier est coordonné par le même
            conducteur de travaux.
          </Heading>
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {SERVICES.map((s, n) => (
                <li key={s.name}>
                  <Reveal delay={(n % 2) * 80} className="group flex gap-4 border-t border-rp-ink/15 py-5">
                    <span className="font-display text-2xl text-rp-brass">{String(n + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="block text-lg font-medium">{s.name}</span>
                      <span className="mt-0.5 block text-sm text-rp-stone">{s.text}</span>
                    </span>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal className="self-start lg:sticky lg:top-24">
              <WallSection />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Estimation ---------- */}
      <section id="estimation" className="py-20 sm:py-28">
        <div className={wrap}>
          <Heading n="03" kicker="Estimation" title="Une première idée du budget, en trente secondes.">
            Réglez la surface et le niveau de finition : la fourchette se met à jour instantanément.
          </Heading>
          <Reveal>
            <Estimator />
          </Reveal>
        </div>
      </section>

      {/* ---------- Réalisations ---------- */}
      <section id="realisations" className="border-y border-rp-ink/10 bg-rp-sand/50 py-20 sm:py-28">
        <div className={wrap}>
          <Heading n="04" kicker="Nos réalisations" title="Cinq chantiers, cinq planches de matériaux." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {PROJECTS.map((p, n) => (
              <Reveal
                key={p.place}
                delay={(n % 3) * 90}
                className={`flex flex-col border border-rp-ink/15 bg-rp-paper ${n < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
              >
                <div className={`grid grid-cols-[2fr_1fr_1fr] ${n < 2 ? "h-48 sm:h-56" : "h-40"}`}>
                  {p.mats.map((m) => (
                    <div key={m.label} className={`relative ${m.cls ?? ""}`} style={m.style}>
                      <span className="absolute bottom-2 left-2 bg-rp-paper/90 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.12em]">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.2em] text-rp-brass">{p.title}</p>
                  <h3 className="mt-1 font-display text-3xl">Projet {p.place}</h3>
                  <p className="mt-2 text-rp-stone">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 grid gap-6 border-t border-rp-ink/15 pt-12 lg:grid-cols-[auto_1fr] lg:gap-14">
            <p className="text-xs uppercase tracking-[0.2em] text-rp-stone">Avis Google</p>
            <figure>
              <blockquote className="font-display text-3xl leading-tight sm:text-5xl">
                « Le devis est précis et détaillé. […] Les finitions sont parfaites. »
              </blockquote>
              <figcaption className="mt-5 text-rp-stone">
                Nils — rénovation d&apos;un appartement parisien, sept mois de travaux
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ---------- Méthode ---------- */}
      <section id="methode" className="py-20 sm:py-28">
        <div className={wrap}>
          <Heading n="05" kicker="La méthode" title="Un chantier se gagne avant de commencer." />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {STEPS.map((s, n) => (
              <li key={s.t}>
                <Reveal delay={n * 90} className="border-t-2 border-rp-ink pt-5">
                  <span className="font-display text-5xl text-rp-brass">{n + 1}</span>
                  <h3 className="mt-3 text-lg font-medium">{s.t}</h3>
                  <p className="mt-1.5 text-sm text-rp-stone">{s.d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Équipe ---------- */}
      <section id="equipe" className="border-y border-rp-ink/10 bg-rp-sand/50 py-20 sm:py-28">
        <div className={wrap}>
          <Heading n="06" kicker="L'équipe Renov PRO" title="Les mains derrière chaque chantier." />
          <ul className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-4">
            {TEAM.map((m, n) => (
              <li key={n}>
                <Reveal delay={(n % 4) * 70}>
                  <div className="grid aspect-[4/5] place-items-center border border-rp-ink/15 bg-rp-paper">
                    <span className="font-display text-7xl text-rp-ink/15">{m.name[0]}</span>
                  </div>
                  <p className="mt-3 font-display text-2xl">{m.name}</p>
                  <p className="text-sm text-rp-stone">{m.role}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Showroom ---------- */}
      <section id="showroom" className="py-20 sm:py-28">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <Heading n="07" kicker="Showroom" title="Un showroom pensé pour vos projets.">
              Venez toucher les matières, comparer les finitions et concevoir votre projet avec nous.
            </Heading>
            <Reveal>
              <ul className="space-y-3 text-lg">
                {["Matières & détails", "Conception personnalisée", "Signature Renov PRO"].map((x) => (
                  <li key={x} className="flex items-center gap-4">
                    <span className="h-px w-8 bg-rp-brass" />
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal className="self-end border border-rp-ink/15 bg-white/50 p-7 sm:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-rp-stone">Adresse</p>
            <p className="mt-2 font-display text-3xl leading-tight">{CONTACT.address}</p>
            <dl className="mt-7 border-t border-rp-ink/15">
              {CONTACT.hours.map(([d, h]) => (
                <div key={d} className="flex justify-between border-b border-rp-ink/15 py-3">
                  <dt>{d}</dt>
                  <dd className="tabular-nums text-rp-stone">{h}</dd>
                </div>
              ))}
            </dl>
            <a
              href={CONTACT.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-block border border-rp-ink px-6 py-3 text-[13px] uppercase tracking-[0.14em] transition hover:bg-rp-ink hover:text-rp-paper"
            >
              Voir l&apos;itinéraire
            </a>
          </Reveal>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section id="contact" className="rp-grid py-20 text-rp-paper sm:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <Heading n="08" kicker="Contact" title="Parlons de votre projet." dark>
              Basés à Paris, nous réalisons des travaux en région parisienne mais aussi dans tout l&apos;Hexagone.
            </Heading>
            <Reveal className="space-y-5">
              <a href={CONTACT.phoneFixedHref} className="block font-display text-4xl transition hover:text-rp-brass sm:text-5xl">
                {CONTACT.phoneFixed}
              </a>
              <a href={CONTACT.phoneMobileHref} className="block font-display text-4xl transition hover:text-rp-brass sm:text-5xl">
                {CONTACT.phoneMobile}
              </a>
              <a href={`mailto:${CONTACT.email}`} className="block break-all text-lg text-rp-line underline-offset-4 hover:underline">
                {CONTACT.email}
              </a>
              <p className="flex gap-6 pt-3 text-[13px] uppercase tracking-[0.14em]">
                <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-rp-brass">
                  Instagram
                </a>
                <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-rp-brass">
                  Facebook
                </a>
              </p>
            </Reveal>
          </div>
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <footer className="bg-rp-ink py-8 text-sm text-rp-paper/60">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-4`}>
          <p>© {new Date().getFullYear()} Renov PRO</p>
          <a href="/login" className="hover:text-rp-paper">
            Espace équipe
          </a>
        </div>
      </footer>
    </>
  );
}
