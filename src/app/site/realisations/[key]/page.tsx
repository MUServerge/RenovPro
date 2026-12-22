/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/site/Reveal";
import { PROJECTS } from "@/components/site/data";
import { Cta, PageHero, Rail, pad } from "@/components/site/ui";

type Props = { params: Promise<{ key: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((p) => ({ key: p.key }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { key } = await params;
  const p = PROJECTS.find((x) => x.key === key);
  return p ? { title: `Projet ${p.place}`, description: p.text } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { key } = await params;
  const i = PROJECTS.findIndex((x) => x.key === key);
  if (i < 0) notFound();
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  return (
    <>
      <PageHero ghost={p.place} title={`Projet ${p.place}`} trail={["/site/realisations", "Réalisations"]} img={`${p.key}-1`}>
        {p.text}
      </PageHero>

      <section className={`${pad} bg-white`}>
        <Rail label={`Projet ${String(i + 1).padStart(2, "0")}`} />
        <p className="mb-8 border-l-4 border-rp-clay pl-3 text-sm font-bold lg:mb-12">
          <button type="button" data-zoom={`/site/${p.key}-1.jpg`} data-zoom-label={p.caps[0]} className="underline decoration-rp-clay decoration-2 underline-offset-4">
            {p.caps[0]}
          </button>
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:gap-[3vw]">
          {[2, 3].map((k) => (
            <Reveal key={k} delay={(k - 2) * 120}>
              <figure>
                <div data-zoom={`/site/${p.key}-${k}.jpg`} data-zoom-label={p.caps[k - 1]} className="rp-zoom aspect-[4/5]">
                  <img src={`/site/${p.key}-${k}.jpg`} alt={p.caps[k - 1]} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <figcaption className="mt-3 border-l-4 border-rp-clay pl-3 text-sm font-bold">{p.caps[k - 1]}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <Link href={`/site/realisations/${next.key}`} className="rp-dark group relative block overflow-hidden px-5 py-16 lg:px-[6vw] lg:py-24">
        <img src={`/site/${next.key}-1.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25 transition duration-700 group-hover:scale-105 group-hover:opacity-35" />
        <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-white/60">Projet suivant</p>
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
