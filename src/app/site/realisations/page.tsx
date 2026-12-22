import ProjectsIndex from "@/components/site/ProjectsIndex";
import { getT, pageMeta } from "@/components/site/i18n-server";
import { Cta, Rail } from "@/components/site/ui";

export const generateMetadata = pageMeta("Réalisations");

export default async function ProjectsPage() {
  const { t } = await getT();
  return (
    <>
      <section className="rp-dark relative overflow-hidden px-5 pb-20 pt-[120px] lg:px-[6vw] lg:pb-10 lg:pt-[72px]">
        <Rail label="Portfolio" />
        <span className="rp-ghost !left-[5vw] !top-[92px] lg:hidden">Portfolio</span>
        <h1 className="rp-rise relative mb-12 flex items-center gap-4 text-4xl font-extrabold lg:sr-only">
          <span className="h-1 w-10 shrink-0 bg-rp-clay" />
          {t("Nos réalisations")}
        </h1>
        <ProjectsIndex />
      </section>
      <Cta />
    </>
  );
}
