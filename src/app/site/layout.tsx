import type { Metadata, Viewport } from "next";
import { Open_Sans } from "next/font/google";
import SiteFooter from "@/components/site/SiteFooter";
import Cursor from "@/components/site/Cursor";
import SiteNav from "@/components/site/SiteNav";
import SmoothScroll from "@/components/site/SmoothScroll";
import ZoomLayer from "@/components/site/ZoomLayer";
import { getT } from "@/components/site/i18n-server";
import "./site.css";

const body = Open_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return {
    title: { default: t("Renov PRO — Construction et rénovation haut de gamme"), template: "%s — Renov PRO" },
    description: t(
      "Renov PRO est une entreprise tous corps d'état spécialisée dans les travaux de construction et rénovation luxe et haut de gamme, à Paris et dans toute la France.",
    ),
    manifest: null,
    appleWebApp: { capable: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#131313",
  width: "device-width",
  initialScale: 1,
};

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { lang } = await getT();
  return (
    <div lang={lang} className={`rp ${body.variable} font-body`}>
      <SiteNav />
      <main>{children}</main>
      <SiteFooter />
      <ZoomLayer />
      <SmoothScroll />
      <Cursor />
    </div>
  );
}
