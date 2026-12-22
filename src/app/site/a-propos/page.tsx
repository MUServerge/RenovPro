/* eslint-disable @next/next/no-img-element */
import Parallax from "@/components/site/Parallax";
import GLPhoto from "@/components/site/GLPhoto";
import Reveal from "@/components/site/Reveal";
import { TEAM } from "@/components/site/data";
import { AboutText, Review } from "@/components/site/sections";
import { getT, pageMeta } from "@/components/site/i18n-server";
import { Cta, Head, PageHero, Rail, pad } from "@/components/site/ui";

export const generateMetadata = pageMeta("À propos");

export default async function AboutPage() {
  const { t } = await getT();
  // "Plombier · Carreleur" → each trade translated on its own
  const role = (r: string) => r.split(" · ").map(t).join(" · ");
  return (
    <>
      <PageHero ghost={t("À propos")} title={t("À propos de nous")} img="p5-1">
        {t("Renov PRO toujours à vos côtés.")}
      </PageHero>

      <section className={`${pad} bg-white`}>
        <Rail label={t("L'entreprise")} />
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-[6vw]">
          <Reveal className="space-y-5 text-lg leading-relaxed text-rp-ink/80">
            <AboutText />
            <p>
              {t("Renov PRO toujours à vos côtés. Notre entreprise est fière de la qualité du travail fourni, de ses tarifs compétitifs et de sa capacité à fournir d'excellents résultats dans les délais.")}
            </p>
            <div className="!mt-9 border-[3px] border-rp-clay p-6 sm:p-8">
              <p className="font-bold text-rp-ink">
                {t("Notre travail ne consiste pas uniquement à réaliser des travaux, mais aussi à bien vous connaître.")}
              </p>
              <ul className="mt-4 space-y-2 text-base">
                {["Qui êtes-vous ?", "Que cherchez-vous ?", "Comment pouvons-nous vous être utiles ?"].map((q) => (
                  <li key={q} className="flex items-center gap-3">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-rp-blush" />
                    {t(q)}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120} className="relative pb-16 pr-10 sm:pr-20">
            <GLPhoto src="/site/in-1.jpg" alt={t("Cuisine sur mesure réalisée par Renov PRO")} className="aspect-[4/3]" eager />
            <Parallax speed={50} className="absolute bottom-0 right-0 w-[45%]">
              <GLPhoto src="/site/in-2.jpg" alt={t("Parquet et bibliothèque sur mesure")} className="aspect-[3/4] border-[6px] border-white shadow-xl" />
            </Parallax>
          </Reveal>
        </div>
      </section>

      <section id="equipe" className={`${pad} bg-rp-cream`}>
        <Rail label={t("L'équipe Renov PRO")} />
        <Head ghost={t("Équipe")} title={t("L'équipe Renov PRO")}>
          {t("Permettez-nous de nous présenter.")}
        </Head>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-4 lg:gap-x-[2vw]">
          {TEAM.map((m, n) => (
            <li key={n}>
              <Reveal delay={(n % 4) * 80}>
                <GLPhoto src={`/site/team-${n + 1}.jpg`} alt={`${m.name}, ${role(m.role)}`} className="aspect-[4/5] bg-white" />
                <p className="mt-4 border-l-4 border-rp-clay pl-3 text-xl font-extrabold">{m.name}</p>
                <p className="pl-4 text-sm text-rp-mute">{role(m.role)}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${pad} bg-white`}>
        <Rail label={t("Avis clients")} />
        <Head ghost={t("Avis")} title={t("Avis clients")} />
        <Review />
      </section>

      <Cta />
    </>
  );
}
