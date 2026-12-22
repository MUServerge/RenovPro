import Estimator from "@/components/site/Estimator";
import Reveal from "@/components/site/Reveal";
import { PageHero, Rail, pad } from "@/components/site/ui";

export const metadata = { title: "Estimation" };

export default function EstimatePage() {
  return (
    <>
      <PageHero ghost="Budget" title="Estimez votre projet" />
      <section className={`${pad} bg-rp-cream`}>
        <Rail label="Estimation" />
        <Reveal>
          <Estimator />
        </Reveal>
      </section>
    </>
  );
}
