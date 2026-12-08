import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { IBM_Plex_Mono, Public_Sans, Spectral } from "next/font/google";
import "./globals.css";
import NavLinks from "@/components/NavLinks";

// Mêmes polices que le SDTE (stde_app/frontend/app/layout.tsx).
const publicSans = Public_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-sans" });
const spectral = Spectral({ subsets: ["latin"], weight: ["400"], style: ["italic"], variable: "--font-serif" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Fiches agents IA : repérer, inventorier, prouver",
  description: "Règles pour repérer et inventorier les agents IA d'une organisation. Chaque règle renvoie au passage exact de sa source.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${publicSans.variable} ${spectral.variable} ${plexMono.variable}`}>
      <body>
        <header className="topbar">
          <div className="wrap">
            <div className="topbar-row">
              <Link href="/" className="logo-block">
                <span className="logo">fiches</span>
                <span className="logo-sub">
                  <span className="t">Agents IA : repérer, inventorier, prouver</span>
                  <span className="s">Règles sourcées, vérifiées sur le texte original</span>
                </span>
              </Link>
            </div>
          </div>
          <nav className="nav2" aria-label="Navigation principale">
            <div className="wrap"><NavLinks /></div>
          </nav>
        </header>
        {children}
        <footer className="pied">
          <div className="pied-inner">
            <span>Chaque extrait est vérifié automatiquement sur sa page source.</span>
            <span><Link href="/methode/">Méthode</Link> · <Link href="/sources/">Sources</Link></span>
          </div>
        </footer>
      </body>
    </html>
  );
}
