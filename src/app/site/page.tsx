/* eslint-disable @next/next/no-img-element */
import Link from "@/components/site/Link";
import ProjectsRail from "@/components/site/ProjectsRail";
import GLPhoto from "@/components/site/GLPhoto";
import Reveal from "@/components/site/Reveal";
import VideoReel from "@/components/site/VideoReel";
import Story from "@/components/site/Story";
import { SERVICES } from "@/components/site/data";
import { AboutText, Review } from "@/components/site/sections";
import { getT } from "@/components/site/i18n-server";
import { Cta, Head, More, Rail, pad } from "@/components/site/ui";

export default async function HomePage() {
  const { t } = await getT();
  return (
    <>
      <Story />

      <section className={`${pad} bg-white`}>
        <Rail label={t("À propos de nous")} />
        <Head ghost={t("À propos")} title={t("À propos de nous")} />
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-[6vw]">
          <Reveal className="space-y-5 text-lg leading-relaxed text-rp-ink/80">
            <AboutText />
            <p className="!mt-8">
              <More href="/site/a-propos">{t("Découvrir l'entreprise et l'équipe")}</More>
            </p>
          </Reveal>
          <Reveal delay={120}>
            <GLPhoto src="/site/in-1.jpg" alt={t("Cuisine sur mesure réalisée par Renov PRO")} className="aspect-[4/3]" />
          </Reveal>
        </div>
      </section>

      <section className={`${pad} bg-rp-cream`}>
        <Rail label={t("Prestations intérieures")} />
        <Head ghost={t("Prestations")} title={t("Nos prestations")}>
          {t("Veuillez faire connaissance avec les travaux d'intérieur que nous réalisons.")}
        </Head>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-5 lg:gap-4">
          {SERVICES.map((s, n) => (
            <li key={s.name}>
              <Reveal delay={(n % 5) * 60}>
                <Link href={`/site/prestations#${s.slug}`} data-cursor={t("Voir")} className="group relative block aspect-[4/5]">
                  <GLPhoto src={`/site/${s.img}.jpg`} alt="" className="absolute inset-0" />
                  <span className="pointer-events-none absolute inset-0 bg-rp-night/40 transition duration-500 group-hover:bg-rp-night/10" />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-base font-extrabold leading-tight text-white lg:text-lg">
                    <span className="mb-2 block text-xs font-bold text-rp-clay">{String(n + 1).padStart(2, "0")}</span>
                    {t(s.name)}
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <More href="/site/prestations">{t("Toutes les prestations")}</More>
        </p>
      </section>

      <section className="rp-dark relative py-20 lg:py-0">
        <ProjectsRail />
      </section>

      <section className={`${pad} bg-white`}>
        <Rail label={t("Avis clients")} />
        <Head ghost={t("Avis")} title={t("Avis clients")} />
        <Review />
      </section>

      <section className={`${pad} rp-dark`}>
        <Rail label={t("En vidéo")} />
        <Head ghost={t("Vidéo")} title={t("Nos artisans à l'œuvre")} />
        <VideoReel />
      </section>

      <Cta />
    </>
  );
}
