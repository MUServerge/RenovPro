import Link from "./Link";
import Reveal from "./Reveal";
import { getT } from "./i18n-server";

export const pad = "relative overflow-hidden px-5 py-20 sm:py-28 lg:px-[6vw]";

// Section title: accent dash + bold title over a huge faded word.
export function Head({ ghost, title, children }: { ghost: string; title: string; children?: React.ReactNode }) {
  return (
    <Reveal className="relative mb-12 pt-6 lg:mb-16 lg:pt-10">
      <span className="rp-ghost">{ghost}</span>
      <h2 className="relative flex items-center gap-4 text-3xl font-extrabold sm:text-4xl lg:text-[2.6vw]">
        <span className="h-1 w-10 shrink-0 bg-rp-clay" />
        {title}
      </h2>
      {children && <p className="relative mt-4 max-w-2xl pl-14 text-lg text-rp-mute">{children}</p>}
    </Reveal>
  );
}

export const Rail = ({ label }: { label: string }) => (
  <div className="rp-rail hidden lg:block" aria-hidden>
    <span>{label}</span>
  </div>
);

// Dark header of an inner page.
export async function PageHero({
  ghost,
  title,
  trail,
  img,
  video,
  children,
}: {
  ghost: string;
  title: string;
  trail?: [string, string];
  img?: string; // background photo, file name in /public/site without extension
  video?: string; // background clip, file name in /public/site/video without extension
  children?: React.ReactNode;
}) {
  const { t } = await getT();
  return (
    <section className={`rp-dark relative overflow-hidden px-5 pb-14 lg:px-[6vw] lg:pb-20 ${img || video ? "pt-[34vh] lg:pt-[44vh]" : "pt-[140px] lg:pt-[190px]"}`}>
      {video ? (
        <video autoPlay muted loop playsInline poster={`/site/video/${video}.jpg`} aria-hidden className="rp-hero-bg">
          <source src={`/site/video/${video}.mp4`} type="video/mp4" />
        </video>
      ) : img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/site/${img}.jpg`} alt="" className="rp-hero-bg" />
      ) : null}
      {(img || video) && <div className="rp-hero-veil absolute inset-0" />}
      {!(img || video) && <span className="rp-ghost !top-[110px] lg:!left-[5vw] lg:!top-[120px]">{ghost}</span>}
      <nav aria-label={t("Fil d'Ariane")} className="rp-rise relative flex flex-wrap items-center gap-2 text-xs font-semibold text-white/50">
        <Link href="/site" className="hover:text-white">
          {t("Accueil")}
        </Link>
        <span aria-hidden>/</span>
        {trail && (
          <>
            <Link href={trail[0]} className="hover:text-white">
              {trail[1]}
            </Link>
            <span aria-hidden>/</span>
          </>
        )}
        <span className="text-rp-clay">{title}</span>
      </nav>
      <h1 className="rp-rise relative mt-5 max-w-[18ch] text-[9.5vw] font-extrabold leading-[1.05] sm:text-6xl lg:text-[4.2vw]" style={{ animationDelay: ".08s" }}>
        {title}
      </h1>
      {children && (
        <p className="rp-rise relative mt-5 max-w-2xl text-lg text-white/70" style={{ animationDelay: ".16s" }}>
          {children}
        </p>
      )}
    </section>
  );
}

// Text link with an arrow, used to send visitors to the full page.
export const More = ({ href, children, dark }: { href: string; children: React.ReactNode; dark?: boolean }) => (
  <Link
    href={href}
    className={`group inline-flex items-center gap-3 text-sm font-bold underline decoration-rp-clay decoration-2 underline-offset-8 ${dark ? "text-white" : "text-rp-ink"}`}
  >
    {children}
    <span aria-hidden className="transition-transform group-hover:translate-x-1.5">
      →
    </span>
  </Link>
);

// Closing call to action shared by inner pages.
export async function Cta() {
  const { t } = await getT();
  return (
    <section className="bg-rp-cream px-5 py-16 lg:px-[6vw] lg:py-20">
      <Reveal className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
        <div>
          <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-[2.6vw]">{t("Parlons de votre projet")}</h2>
          <p className="mt-3 max-w-xl text-lg text-rp-mute">{t("Nous aimerions être à votre écoute.")}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/site/contact" className="rp-btn">
            {t("Nous contacter")}
          </Link>
          <Link href="/site/estimation" className="rp-btn-line">
            {t("Estimer mon projet")}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
