import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, Instrument_Serif } from "next/font/google";
import "./site.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Renov PRO — Construction et rénovation haut de gamme",
  description:
    "Renov PRO est une entreprise tous corps d'état spécialisée dans les travaux de construction et rénovation luxe et haut de gamme, à Paris et dans toute la France.",
  manifest: null,
  appleWebApp: { capable: false },
};

export const viewport: Viewport = {
  themeColor: "#100e0b",
  width: "device-width",
  initialScale: 1,
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="fr" className={`rp ${display.variable} ${serif.variable} ${body.variable} font-body`}>
      {children}
    </div>
  );
}
