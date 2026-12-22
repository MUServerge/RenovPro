/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "@/components/site/Link";
import { notFound } from "next/navigation";
import GLPhoto from "@/components/site/GLPhoto";
import Reveal from "@/components/site/Reveal";
import { PROJECTS } from "@/components/site/data";
import { getT } from "@/components/site/i18n-server";
import { Cta, PageHero, Rail, pad } from "@/components/site/ui";

type Props = { params: Promise<{ key: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { key } = await params;
  const p = PROJECTS.find((x) => x.key === key);
  const { t } = await getT();
  return p ? { title: `${t("Projet")} ${p.place}`, description: t(p.text) } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { key } = await params;
  const i = PROJECTS.findIndex((x) => x.key === key);
  if (i < 0) notFound();
  const p = PROJECTS[i];
  const { t } = await getT();
  const caps = p.caps.map(t);
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  return (
    <>
      <PageHero ghost={p.place} title={`${t("Projet")} ${p.place}`} trail={["/site/realisations", t("Réalisations")]} img={`${p.key}-1`}>
        {t(p.text)}
      </PageHero>

      <section className={`${pad} bg-white`}>
        <Rail label={`${t("Projet")} ${String(i + 1).padStart(2, "0")}`} />
        <p className="mb-8 border-l-4 border-rp-clay pl-3 text-sm font-bold lg:mb-12">
          <button type="button" data-zoom={`/site/${p.key}-1.jpg`} data-zoom-label={caps[0]} className="underline decoration-rp-clay decoration-2 underline-offset-4">
            {caps[0]}
          </button>
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:gap-[3vw]">
          {[2, 3].map((k) => (
            <Reveal key={k} delay={(k - 2) * 120}>
              <figure>
                <GLPhoto src={`/site/${p.key}-${k}.jpg`} alt={caps[k - 1]} data-zoom={`/site/${p.key}-${k}.jpg`} data-zoom-label={caps[k - 1]} className="aspect-[4/5]" />
                <figcaption className="mt-3 border-l-4 border-rp-clay pl-3 text-sm font-bold">{caps[k - 1]}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <Link href={`/site/realisations/${next.key}`} className="rp-dark group relative block overflow-hidden px-5 py-16 lg:px-[6vw] lg:py-24">
        <img src={`/site/${next.key}-1.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25 transition duration-700 group-hover:scale-105 group-hover:opacity-35" />
        <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-white/60">{t("Projet suivant")}</p>
        <p className="relative mt-3 flex items-center gap-5 text-4xl font-extrabold sm:text-6xl lg:text-[4.2vw]">
          {next.place}
          <span aria-hidden className="text-rp-clay transition-transform group-hover:translate-x-3">
            →
          </span>
        </p>
      </Link>

      <Cta />
    </>
  );
}
