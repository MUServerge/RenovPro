import type { Metadata, Viewport } from "next";
import { Open_Sans } from "next/font/google";
import SiteFooter from "@/components/site/SiteFooter";
import Cursor from "@/components/site/Cursor";
import SiteNav from "@/components/site/SiteNav";
import SmoothScroll from "@/components/site/SmoothScroll";
import ZoomLayer from "@/components/site/ZoomLayer";
import "./site.css";

const body = Open_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Renov PRO — Construction et rénovation haut de gamme", template: "%s — Renov PRO" },
  description:
    "Renov PRO est une entreprise tous corps d'état spécialisée dans les travaux de construction et rénovation luxe et haut de gamme, à Paris et dans toute la France.",
  manifest: null,
  appleWebApp: { capable: false },
};

export const viewport: Viewport = {
  themeColor: "#131313",
  width: "device-width",
  initialScale: 1,
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="fr" className={`rp ${body.variable} font-body`}>
      <SiteNav />
      <main>{children}</main>
      <SiteFooter />
      <ZoomLayer />
      <SmoothScroll />
      <Cursor />
    </div>
  );
}
