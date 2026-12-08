import Link from "next/link";
import { ETIQUETTE, Etiquette, SOLIDITE } from "@/lib/data";

/** Pastille au format .tag du SDTE (petite, majuscules, point de couleur). */
export function Tag({ txt, fg, bg, title }: { txt: string; fg: string; bg: string; title?: string }) {
  return <span className="tag" title={title} style={{ color: fg, background: bg }}><span className="dot" />{txt}</span>;
}
/** Variante discrète : fond blanc, seul le point porte la couleur. */
export function TagDiscret({ txt, dot, title }: { txt: string; dot: string; title?: string }) {
  return <span className="tag discret" title={title} style={{ ["--dot" as string]: dot } as React.CSSProperties}><span className="dot" />{txt}</span>;
}
export function TagSolidite({ n }: { n: number }) {
  const t = SOLIDITE[n];
  return <Tag txt={t[0]} fg={t[1]} bg={t[2]} title={t[3]} />;
}
export function TagEtiquette({ e }: { e: Etiquette }) {
  const t = ETIQUETTE[e];
  return <TagDiscret txt={t[0]} dot={t[1]} title={t[3]} />;
}

export function Page({ children }: { children: React.ReactNode }) {
  return <main className="main">{children}</main>;
}
export function H1({ children }: { children: React.ReactNode }) {
  return <h1 className="h1">{children}</h1>;
}
export function H2({ children, id }: { children: React.ReactNode; id?: string }) {
  return <h2 id={id} className="h2">{children}</h2>;
}
export function Box({ children }: { children: React.ReactNode }) {
  return <div className="box">{children}</div>;
}
/** Fil d'Ariane (canada.ca) : Accueil › … */
export function Fil({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="fil" aria-label="Fil d'Ariane">
      <Link href="/">Accueil</Link>
      {items.map((it) => (
        <span key={it.label}>
          <span className="sep" aria-hidden>›</span>
          {it.href ? <Link href={it.href}>{it.label}</Link> : it.label}
        </span>
      ))}
    </nav>
  );
}
