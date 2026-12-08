import Link from "next/link";
import { notFound } from "next/navigation";
import { regles, solidite, themeBySlug, themes } from "@/lib/data";
import { Fil, H1, Page } from "@/components/ui";
import RegleCard from "@/components/RegleCard";

export function generateStaticParams() {
  return themes.map((t) => ({ slug: t.slug }));
}

export default function ThemePage({ params }: { params: { slug: string } }) {
  const t = themeBySlug[params.slug];
  if (!t) notFound();
  const rs = regles.filter((r) => r.theme === t.slug).sort((a, b) => solidite(b) - solidite(a));
  const i = themes.findIndex((x) => x.slug === t.slug);
  const prev = themes[i - 1], next = themes[i + 1];
  return (
    <Page>
      <div className="lecture">
        <Fil items={[{ label: "Thèmes", href: "/#themes" }, { label: t.titre }]} />
        <H1>{t.titre}</H1>
        <p className="sous">{t.resume} Règles classées de la plus solide à la moins solide.</p>
        {rs.map((r) => <RegleCard key={r.id} r={r} />)}
        <nav className="pager" aria-label="Thèmes voisins">
          {prev ? <Link href={`/theme/${prev.slug}/`}>← {prev.titre}</Link> : <span />}
          {next ? <Link href={`/theme/${next.slug}/`}>{next.titre} →</Link> : <span />}
        </nav>
      </div>
    </Page>
  );
}
