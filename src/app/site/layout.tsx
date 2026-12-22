import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./site.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const body = Jost({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Renov PRO — Construction et rénovation haut de gamme",
  description:
    "Renov PRO est une entreprise tous corps d'état spécialisée dans les travaux de construction et rénovation luxe et haut de gamme, à Paris et dans toute la France.",
  manifest: null,
  appleWebApp: { capable: false },
};

export const viewport: Viewport = {
  themeColor: "#0f2238",
  width: "device-width",
  initialScale: 1,
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="fr" className={`rp ${display.variable} ${body.variable} font-body`}>
      {children}
    </div>
  );
}
