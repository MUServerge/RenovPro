/* eslint-disable @next/next/no-img-element */
import GLPhoto from "@/components/site/GLPhoto";
import Reveal from "@/components/site/Reveal";
import { CONTACT } from "@/components/site/data";
import { Cta, PageHero, Rail, pad } from "@/components/site/ui";

export const metadata = { title: "Showroom" };

export default function ShowroomPage() {
  return (
    <>
      <PageHero ghost="Showroom" title="Découvrez le showroom Renov PRO" img="show-2">
        Un espace pensé pour imaginer, comparer et concevoir des intérieurs haut de gamme sur mesure.
      </PageHero>

      <section className={`${pad} bg-white`}>
        <Rail label="Showroom" />
        <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-[5vw]">
          <Reveal>
            <GLPhoto src="/site/show-1.jpg" alt="Façade du showroom Renov PRO" data-zoom="/site/show-1.jpg" data-zoom-label="Showroom Renov PRO" className="aspect-[1300/925]" eager />
          </Reveal>
          <Reveal delay={120}>
            <p className="text-lg leading-relaxed text-rp-ink/80">
              Découvrez un espace dédié aux matériaux haut de gamme, à l&apos;inspiration et à l&apos;accompagnement personnalisé
              pour vos rénovations.
            </p>
            <ul className="mt-6 space-y-2 font-bold">
              {["Matières & détails", "Conception personnalisée", "Signature Renov PRO"].map((x) => (
                <li key={x} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-rp-blush" />
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-[3px] border-rp-clay p-6">
              <p className="font-extrabold">{CONTACT.address}</p>
              <dl className="mt-4">
                {CONTACT.hours.map(([d, h]) => (
                  <div key={d} className="flex justify-between border-t border-rp-ink/10 py-2.5">
                    <dt>{d}</dt>
                    <dd className="font-bold tabular-nums">{h}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <a href={CONTACT.mapsHref} target="_blank" rel="noopener noreferrer" className="rp-btn mt-7">
              Voir l&apos;itinéraire
            </a>
          </Reveal>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-3 lg:mt-14 lg:gap-4">
          {["show-2", "show-3", "show-4"].map((img, n) => (
            <Reveal key={img} delay={n * 100}>
              <GLPhoto src={`/site/${img}.jpg`} alt="Intérieur du showroom Renov PRO" data-zoom={`/site/${img}.jpg`} data-zoom-label="Showroom Renov PRO" className="aspect-[4/3]" />
            </Reveal>
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}
