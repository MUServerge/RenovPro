/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Reveal from "@/components/site/Reveal";
import Tilt from "@/components/site/Tilt";
import { PROJECTS } from "@/components/site/data";
import { Cta, PageHero, Rail, pad } from "@/components/site/ui";

export const metadata = { title: "Réalisations" };

export default function ProjectsPage() {
  return (
    <>
      <PageHero ghost="Portfolio" title="Nos réalisations" img="gar-1" />

      <section className={`${pad} bg-white`}>
        <Rail label="Portfolio" />
        <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:gap-x-[3vw] lg:gap-y-20">
          {PROJECTS.map((p, n) => (
            <li key={p.key} className={n === 0 ? "sm:col-span-2" : ""}>
              <Reveal delay={(n % 2) * 100}>
                <Link href={`/site/realisations/${p.key}`} className="group block">
                  <Tilt max={n === 0 ? 4 : 7}>
                    <div className={`rp-zoom ${n === 0 ? "aspect-[4/3] sm:aspect-[21/9]" : "aspect-[4/3]"}`}>
                      <img src={`/site/${p.key}-1.jpg`} alt={p.caps[0]} loading={n ? "lazy" : undefined} className="h-full w-full object-cover" />
                    </div>
                  </Tilt>
                  <div className="mt-5 flex items-baseline gap-4">
                    <span className="text-sm font-bold tabular-nums text-rp-mute">{String(n + 1).padStart(2, "0")}</span>
                    <div>
                      <h2 className="text-2xl font-extrabold decoration-rp-clay decoration-4 underline-offset-8 group-hover:underline lg:text-3xl">
                        Projet {p.place}
                      </h2>
                      <p className="mt-2 max-w-xl text-rp-mute">{p.text}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <Cta />
    </>
  );
}
