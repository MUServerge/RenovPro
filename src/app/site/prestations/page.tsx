/* eslint-disable @next/next/no-img-element */
import Link from "@/components/site/Link";
import GLPhoto from "@/components/site/GLPhoto";
import Reveal from "@/components/site/Reveal";
import ServiceIndex from "@/components/site/ServiceIndex";
import VideoReel from "@/components/site/VideoReel";
import { CONTACT, SERVICES } from "@/components/site/data";
import { SiteShots } from "@/components/site/sections";
import { getT, pageMeta } from "@/components/site/i18n-server";
import { Cta, Head, PageHero, Rail, pad } from "@/components/site/ui";

export const generateMetadata = pageMeta("Prestations");

export default async function ServicesPage() {
  const { t } = await getT();
  return (
    <>
      <PageHero ghost={t("Prestations")} title={t("Nos prestations")} video="v-pistolet">
        {t("Veuillez faire connaissance avec les travaux d'intérieur que nous réalisons.")}
      </PageHero>

      <section className="relative bg-rp-cream px-5 py-10 sm:py-16 lg:px-[6vw]">
        <Rail label={t("Prestations intérieures")} />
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
                  <h2 className="-mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:-mt-[1.6vw] lg:text-[2.7vw]">{t(s.name)}</h2>
                  {s.text && <p className="mt-5 max-w-md text-lg leading-relaxed text-rp-ink/75">{t(s.text)}</p>}
                  <Link
                    href="/site/contact"
                    className="group mt-7 inline-flex items-center gap-3 text-sm font-bold underline decoration-rp-clay decoration-2 underline-offset-8"
                  >
                    {t("Demander un devis")}
                    <span aria-hidden className="transition-transform group-hover:translate-x-1.5">
                      →
                    </span>
                  </Link>
                </Reveal>

                <Reveal delay={120}>
                  <div className={`relative ${s.clip ? "pb-10 pr-[18%]" : ""}`}>
                    <GLPhoto
                      src={`/site/${s.img}.jpg`}
                      alt={t(s.name)}
                      eager={!n}
                      data-zoom={`/site/${s.img}.jpg`}
                      data-zoom-label={t(s.name)}
                      className={s.img === "svc-pu" ? "aspect-[358/301] max-w-[358px]" : "aspect-[4/5]"}
                    />
                    {s.clip && (
                      <div
                        data-zoom={`/site/video/${s.clip}.mp4`}
                        data-zoom-video
                        data-zoom-label={t(s.name)}
                        className="absolute bottom-0 right-0 w-[38%] border-[6px] border-rp-cream shadow-2xl"
                      >
                        <video
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="none"
                          poster={`/site/video/${s.clip}.jpg`}
                          aria-label={`${t(s.name)} — ${t("vidéo du chantier")}`}
                          className="aspect-[9/16] w-full object-cover"
                        >
                          <source src={`/site/video/${s.clip}.mp4`} type="video/mp4" />
                        </video>
                      </div>
                    )}
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${pad} rp-dark`}>
        <Rail label={t("En vidéo")} />
        <Head ghost={t("Vidéo")} title={t("Nos artisans à l'œuvre")} />
        <VideoReel />
      </section>

      <section className={`${pad} bg-white`}>
        <Rail label={t("Sur le chantier")} />
        <Head ghost={t("Chantier")} title={t("Sur le chantier")} />
        <SiteShots />
        <p className="mt-8 text-center">
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="font-bold underline decoration-rp-clay decoration-2 underline-offset-4 hover:text-rp-blush">
            {t("Plus de photos sur notre page Instagram")}
          </a>
        </p>
      </section>

      <Cta />
    </>
  );
}
