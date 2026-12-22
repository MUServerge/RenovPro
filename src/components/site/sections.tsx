/* eslint-disable @next/next/no-img-element */
import Reveal from "./Reveal";
import Tilt from "./Tilt";

// The one Google review quoted on renovprofrance.fr.
export function Review() {
  return (
    <Reveal className="mx-auto max-w-4xl border-[3px] border-rp-clay p-7 sm:p-12">
      <p className="text-sm font-bold text-rp-mute">Avis Google</p>
      <blockquote className="mt-4 space-y-4 text-lg leading-relaxed text-rp-ink/85">
        <p>
          Pour la rénovation de mon appartement parisien (7 mois de travaux), ce fut un réel plaisir de travailler avec les
          équipes de RenovPro.
        </p>
        <p className="text-xl font-bold text-rp-ink">
          Le devis est précis et détaillé. Les travaux sont réalisés avec soin et les finitions sont parfaites.
        </p>
        <p>
          Ce fut aussi très appréciable de pouvoir compter sur l&apos;équipe pour avoir des conseils honnêtes (privilégiant
          l&apos;aspect pratique et esthétique). La communication était très fluide et tout s&apos;est vraiment super bien passé.
        </p>
      </blockquote>
      <p className="mt-6 flex items-center gap-3 font-extrabold">
        <span className="h-1 w-8 bg-rp-clay" />
        Nils
      </p>
    </Reveal>
  );
}

const SITE_SHOTS = [
  ["ch-1", "Peinture au pistolet"],
  ["ch-2", "Électricité"],
  ["ch-4", "Menuiserie intérieure"],
  ["ch-5", "Parquet"],
  ["ch-7", "Livraison"],
  ["ch-3", "Électricité"],
  ["ch-9", "Parquet"],
  ["ch-6", "Menuiserie"],
  ["ch-8", "Peinture et enduit"],
  ["ch-10", "Éclairage"],
];

export function SiteShots() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
      {SITE_SHOTS.map(([img, cap], n) => (
        <Reveal key={img} delay={(n % 5) * 70}>
          <Tilt>
            <figure data-zoom={`/site/${img}.jpg`} data-zoom-label={cap} className="relative aspect-[3/4] [transform-style:preserve-3d]">
              <div className="rp-zoom h-full">
                <img src={`/site/${img}.jpg`} alt={cap} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="rp-pop absolute bottom-0 left-0 bg-white px-3 py-1.5 text-xs font-bold">{cap}</figcaption>
            </figure>
          </Tilt>
        </Reveal>
      ))}
    </div>
  );
}

export function AboutText() {
  return (
    <>
      <p>
        Passionnés de la construction et de la décoration, nous avons réuni des artisans qualifiés qui représentent
        aujourd&apos;hui <strong className="text-rp-ink">Renov PRO</strong>.
      </p>
      <p>
        Notre équipe d&apos;artisans du bâtiment qualifiés saura transformer votre vision en structure tangible. Basés à
        Paris, nous réalisons des travaux en région parisienne mais aussi dans tout l&apos;Hexagone.
      </p>
    </>
  );
}
