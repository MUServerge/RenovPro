/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import ProjectsRail from "@/components/site/ProjectsRail";
import Reveal from "@/components/site/Reveal";
import VideoReel from "@/components/site/VideoReel";
import Tilt from "@/components/site/Tilt";
import Story from "@/components/site/Story";
import { SERVICES } from "@/components/site/data";
import { AboutText, Review } from "@/components/site/sections";
import { Cta, Head, More, Rail, pad } from "@/components/site/ui";

export default function HomePage() {
  return (
    <>
      <Story />

      <section className={`${pad} bg-white`}>
        <Rail label="À propos de nous" />
        <Head ghost="À propos" title="À propos de nous" />
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-[6vw]">
          <Reveal className="space-y-5 text-lg leading-relaxed text-rp-ink/80">
            <AboutText />
            <p className="!mt-8">
              <More href="/site/a-propos">Découvrir l&apos;entreprise et l&apos;équipe</More>
            </p>
          </Reveal>
          <Reveal delay={120} className="rp-zoom">
            <img src="/site/in-1.jpg" alt="Cuisine sur mesure réalisée par Renov PRO" loading="lazy" className="w-full" />
          </Reveal>
        </div>
      </section>

      <section className={`${pad} bg-rp-cream`}>
        <Rail label="Prestations intérieures" />
        <Head ghost="Prestations" title="Nos prestations">
          Veuillez faire connaissance avec les travaux d&apos;intérieur que nous réalisons.
        </Head>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-5 lg:gap-4">
          {SERVICES.map((s, n) => (
            <li key={s.name}>
              <Reveal delay={(n % 5) * 60}>
                <Tilt>
                  <Link href={`/site/prestations#${s.slug}`} className="group relative block aspect-[4/5] [transform-style:preserve-3d]">
                    <span className="rp-zoom absolute inset-0 block">
                      <img src={`/site/${s.img}.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
                      <span className="absolute inset-0 bg-rp-night/45 transition group-hover:bg-rp-night/20" />
                    </span>
                    <span className="rp-pop absolute inset-x-0 bottom-0 p-4 text-base font-extrabold leading-tight text-white lg:text-lg">
                      <span className="mb-2 block text-xs font-bold text-rp-clay">{String(n + 1).padStart(2, "0")}</span>
                      {s.name}
                    </span>
                  </Link>
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <More href="/site/prestations">Toutes les prestations</More>
        </p>
      </section>

      <section className="rp-dark relative py-20 lg:py-0">
        <ProjectsRail />
      </section>

      <section className={`${pad} bg-white`}>
        <Rail label="Avis clients" />
        <Head ghost="Avis" title="Avis clients" />
        <Review />
      </section>

      <section className={`${pad} rp-dark`}>
        <Rail label="En vidéo" />
        <Head ghost="Vidéo" title="Nos artisans à l'œuvre" />
        <VideoReel />
      </section>

      <Cta />
    </>
  );
}
