/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Reveal from "@/components/site/Reveal";
import Tilt from "@/components/site/Tilt";
import ServiceIndex from "@/components/site/ServiceIndex";
import VideoReel from "@/components/site/VideoReel";
import { CONTACT, SERVICES } from "@/components/site/data";
import { SiteShots } from "@/components/site/sections";
import { Cta, Head, PageHero, Rail, pad } from "@/components/site/ui";

export const metadata = { title: "Prestations" };

export default function ServicesPage() {
  return (
    <>
      <PageHero ghost="Prestations" title="Nos prestations" video="v-pistolet">
        Veuillez faire connaissance avec les travaux d&apos;intérieur que nous réalisons.
      </PageHero>

      <section className="relative bg-rp-cream px-5 py-10 sm:py-16 lg:px-[6vw]">
        <Rail label="Prestations intérieures" />
        <div className="grid gap-[5vw] lg:grid-cols-[210px_1fr]">
          <ServiceIndex />
          <div>
            {SERVICES.map((s, n) => (
              <article
                key={s.slug}
                id={s.slug}
                className="grid scroll-mt-24 items-center gap-8 border-t border-rp-ink/15 py-12 first:border-t-0 lg:grid-cols-2 lg:gap-[5vw] lg:py-20"
              >
                <Reveal className={n % 2 ? "lg:order-2" : ""}>
                  <p className="text-[18vw] font-extrabold leading-[0.8] text-rp-ink/[0.07] sm:text-8xl lg:text-[8vw]">
                    {String(n + 1).padStart(2, "0")}
                  </p>
                  <h2 className="-mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:-mt-[1.6vw] lg:text-[2.7vw]">{s.name}</h2>
                  {s.text && <p className="mt-5 max-w-md text-lg leading-relaxed text-rp-ink/75">{s.text}</p>}
                  <Link
                    href="/site/contact"
                    className="group mt-7 inline-flex items-center gap-3 text-sm font-bold underline decoration-rp-clay decoration-2 underline-offset-8"
                  >
                    Demander un devis
                    <span aria-hidden className="transition-transform group-hover:translate-x-1.5">
                      →
                    </span>
                  </Link>
                </Reveal>

                <Reveal delay={120}>
                  <Tilt className={s.clip ? "pb-10 pr-[18%]" : ""} max={7}>
                    <div
                      data-zoom={`/site/${s.img}.jpg`}
                      data-zoom-label={s.name}
                      className={`rp-zoom ${s.img === "svc-pu" ? "max-w-[358px]" : "aspect-[4/5]"}`}
                    >
                      <img src={`/site/${s.img}.jpg`} alt={s.name} loading={n ? "lazy" : undefined} className="h-full w-full object-cover" />
                    </div>
                    {s.clip && (
                      <div
                        data-zoom={`/site/video/${s.clip}.mp4`}
                        data-zoom-video
                        data-zoom-label={s.name}
                        className="rp-pop absolute -bottom-10 -right-[22%] w-[46%] border-[6px] border-rp-cream shadow-2xl"
                      >
                        <video
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="none"
                          poster={`/site/video/${s.clip}.jpg`}
                          aria-label={`${s.name} — vidéo du chantier`}
                          className="aspect-[9/16] w-full object-cover"
                        >
                          <source src={`/site/video/${s.clip}.mp4`} type="video/mp4" />
                        </video>
                      </div>
                    )}
                  </Tilt>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${pad} rp-dark`}>
        <Rail label="En vidéo" />
        <Head ghost="Vidéo" title="Nos artisans à l'œuvre" />
        <VideoReel />
      </section>

      <section className={`${pad} bg-white`}>
        <Rail label="Sur le chantier" />
        <Head ghost="Chantier" title="Sur le chantier" />
        <SiteShots />
        <p className="mt-8 text-center">
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="font-bold underline decoration-rp-clay decoration-2 underline-offset-4 hover:text-rp-blush">
            Plus de photos sur notre page Instagram
          </a>
        </p>
      </section>

      <Cta />
    </>
  );
}
