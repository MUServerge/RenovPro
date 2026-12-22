import Services from "@/components/site/Services";
import VideoReel from "@/components/site/VideoReel";
import { CONTACT } from "@/components/site/data";
import { SiteShots } from "@/components/site/sections";
import { Cta, Head, PageHero, Rail, pad } from "@/components/site/ui";

export const metadata = { title: "Prestations" };

export default function ServicesPage() {
  return (
    <>
      <PageHero ghost="Prestations" title="Nos prestations" video="v-pistolet">
        Veuillez faire connaissance avec les travaux d&apos;intérieur que nous réalisons.
      </PageHero>

      <section className={`${pad} bg-rp-cream`}>
        <Rail label="Prestations intérieures" />
        <Services />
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
