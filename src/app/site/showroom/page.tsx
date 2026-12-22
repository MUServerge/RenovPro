import GLPhoto from "@/components/site/GLPhoto";
import OpenNow, { Hours } from "@/components/site/OpenNow";
import Reveal from "@/components/site/Reveal";
import ShowroomTour from "@/components/site/ShowroomTour";
import { CONTACT } from "@/components/site/data";
import Link from "@/components/site/Link";
import { getT, pageMeta } from "@/components/site/i18n-server";
import { Cta, Rail } from "@/components/site/ui";

export const generateMetadata = pageMeta("Showroom");

export default async function ShowroomPage() {
  const { t } = await getT();
  const [street, city] = CONTACT.address.split(", ");
  return (
    <>
      {/* first screen */}
      <section className="rp-dark relative overflow-hidden px-5 pb-14 pt-[120px] lg:min-h-screen lg:px-[6vw] lg:pb-0 lg:pt-[72px]">
        <Rail label="Showroom" />
        <span className="rp-ghost !left-[4vw] !top-[84px] lg:!top-[13vh]">Showroom</span>
        <div className="relative grid items-center gap-10 lg:min-h-[calc(100vh-72px)] lg:grid-cols-[1fr_1.1fr] lg:gap-[5vw]">
          <div>
            <OpenNow className="rp-rise mb-6 text-white" />
            <h1 className="text-[12vw] font-extrabold leading-[1.02] tracking-[-0.01em] lg:text-[5.2vw]">
              <span className="rp-line">
                <span>{t("Le showroom")}</span>
              </span>
              <span className="rp-line">
                <span className="text-rp-clay">Renov PRO</span>
              </span>
            </h1>
            <p className="rp-rise mt-6 max-w-md border-l-2 border-rp-clay pl-4 text-white/75 lg:text-lg">
              {t("Un espace pensé pour imaginer, comparer et concevoir des intérieurs haut de gamme sur mesure.")}
            </p>
            <div className="rp-rise mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href={CONTACT.mapsHref} target="_blank" rel="noopener noreferrer" className="rp-btn">
                {t("Voir l'itinéraire")}
              </a>
              <a href="#infos" className="text-sm font-bold underline decoration-rp-clay decoration-2 underline-offset-8">
                {t("Horaires et adresse")} ↓
              </a>
            </div>
          </div>
          <div className="relative">
            <GLPhoto
              src="/site/show-1.jpg"
              alt={t("Façade du showroom Renov PRO")}
              data-zoom="/site/show-1.jpg"
              data-zoom-label={t("Façade du showroom")}
              className="aspect-[1300/925]"
              eager
            />
            <p className="absolute -bottom-px left-0 bg-rp-night px-4 py-3 text-xs font-bold lg:text-sm">
              {street}
              <span className="block font-semibold text-white/60">{city}</span>
            </p>
          </div>
        </div>
      </section>

      {/* what is inside */}
      <section className="relative bg-rp-cream px-5 py-16 lg:px-[6vw] lg:py-[12vh]">
        <Rail label={t("À découvrir")} />
        <Reveal>
          <p className="max-w-3xl text-2xl font-extrabold leading-snug lg:mb-[4vh] lg:text-[2.6vw] lg:leading-[1.2]">
            {t("Découvrez un espace dédié aux matériaux haut de gamme, à l'inspiration et à l'accompagnement personnalisé pour vos rénovations.")}
          </p>
        </Reveal>
        <ShowroomTour />
      </section>

      {/* practical */}
      <section id="infos" className="rp-dark relative scroll-mt-20 px-5 py-16 lg:px-[6vw] lg:py-[14vh]">
        <Rail label={t("Infos pratiques")} />
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-[8vw]">
          <Reveal>
            <p className="mb-5 flex items-center gap-4 text-sm font-bold text-white/60">
              <span className="h-0.5 w-10 bg-rp-clay" />
              {t("Adresse")}
            </p>
            <a href={CONTACT.mapsHref} target="_blank" rel="noopener noreferrer" data-cursor={t("Plan")} className="group block">
              <span className="block text-3xl font-extrabold leading-tight transition group-hover:text-rp-clay lg:text-[3.4vw]">{street}</span>
              <span className="mt-2 block text-xl font-semibold text-white/60 lg:text-[1.7vw]">{city}</span>
            </a>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={CONTACT.mapsHref} target="_blank" rel="noopener noreferrer" className="rp-btn">
                {t("Voir l'itinéraire")}
              </a>
              <Link href="/site/contact" className="rp-btn-line">
                {t("Prendre rendez-vous")}
              </Link>
            </div>
            <p className="mt-10 text-sm text-white/60">
              {t("Une question avant de venir ?")}{" "}
              <a href={CONTACT.phoneFixedHref} className="font-bold text-white underline decoration-rp-clay decoration-2 underline-offset-4">
                {CONTACT.phoneFixed}
              </a>
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="mb-5 flex items-center justify-between gap-4">
              <p className="flex items-center gap-4 text-sm font-bold text-white/60">
                <span className="h-0.5 w-10 bg-rp-clay" />
                {t("Horaires")}
              </p>
              <OpenNow />
            </div>
            <Hours rows={CONTACT.hours} />
          </Reveal>
        </div>
      </section>

      <Cta />
    </>
  );
}
