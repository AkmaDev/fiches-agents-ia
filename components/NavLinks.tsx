"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { label: "Accueil", href: "/", match: (p: string) => p === "/" },
  { label: "Thèmes", href: "/#themes", match: (p: string) => p.startsWith("/theme") },
  { label: "Sources", href: "/sources/", match: (p: string) => p.startsWith("/sources") },
  { label: "Méthode", href: "/methode/", match: (p: string) => p.startsWith("/methode") },
];

export default function NavLinks() {
  const p = usePathname() ?? "/";
  return (
    <div className="nav2-row">
      {ITEMS.map((it) => (
        <Link key={it.label} href={it.href} className={`nav2-item${it.match(p) ? " on" : ""}`}>{it.label}</Link>
      ))}
    </div>
  );
}
