import Estimator from "@/components/site/Estimator";
import Reveal from "@/components/site/Reveal";
import { getT, pageMeta } from "@/components/site/i18n-server";
import { PageHero, Rail, pad } from "@/components/site/ui";

export const generateMetadata = pageMeta("Estimation");

export default async function EstimatePage() {
  const { t } = await getT();
  return (
    <>
      <PageHero ghost="Budget" title={t("Estimez votre projet")} />
      <section className={`${pad} bg-rp-cream`}>
        <Rail label={t("Estimation")} />
        <Reveal>
          <Estimator />
        </Reveal>
      </section>
    </>
  );
}
