/* eslint-disable @next/next/no-img-element */
import Parallax from "@/components/site/Parallax";
import Reveal from "@/components/site/Reveal";
import Tilt from "@/components/site/Tilt";
import { TEAM } from "@/components/site/data";
import { AboutText, Review } from "@/components/site/sections";
import { Cta, Head, PageHero, Rail, pad } from "@/components/site/ui";

export const metadata = { title: "À propos" };

export default function AboutPage() {
  return (
    <>
      <PageHero ghost="À propos" title="À propos de nous" img="p5-1">
        Renov PRO toujours à vos côtés.
      </PageHero>

      <section className={`${pad} bg-white`}>
        <Rail label="L'entreprise" />
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-[6vw]">
          <Reveal className="space-y-5 text-lg leading-relaxed text-rp-ink/80">
            <AboutText />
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
              <img src="/site/in-1.jpg" alt="Cuisine sur mesure réalisée par Renov PRO" className="w-full" />
            </div>
            <Parallax speed={50} className="absolute bottom-0 right-0 w-[45%]">
              <img src="/site/in-2.jpg" alt="Parquet et bibliothèque sur mesure" className="w-full border-[6px] border-white shadow-xl" />
            </Parallax>
          </Reveal>
        </div>
      </section>

      <section id="equipe" className={`${pad} bg-rp-cream`}>
        <Rail label="L'équipe Renov PRO" />
        <Head ghost="Équipe" title="L'équipe Renov PRO">
          Permettez-nous de nous présenter.
        </Head>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-4 lg:gap-x-[2vw]">
          {TEAM.map((m, n) => (
            <li key={n}>
              <Reveal delay={(n % 4) * 80}>
                <Tilt>
                  <div className="rp-zoom aspect-[4/5] bg-white">
                    <img
                      src={`/site/team-${n + 1}.jpg`}
                      alt={`${m.name}, ${m.role}`}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale transition-[filter] duration-500 hover:grayscale-0"
                    />
                  </div>
                </Tilt>
                <p className="mt-4 border-l-4 border-rp-clay pl-3 text-xl font-extrabold">{m.name}</p>
                <p className="pl-4 text-sm text-rp-mute">{m.role}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${pad} bg-white`}>
        <Rail label="Avis clients" />
        <Head ghost="Avis" title="Avis clients" />
        <Review />
      </section>

      <Cta />
    </>
  );
}
