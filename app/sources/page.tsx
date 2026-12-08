import Link from "next/link";
import { FIABILITE, regles, sources } from "@/lib/data";
import { Fil, H1, Page, TagDiscret } from "@/components/ui";

const ORDRE = ["officiel", "praticien", "éditeur", "labo", "secondaire", "fragile"];
const POINT: Record<string, string> = { officiel: "#18753c", praticien: "#0063cb", "éditeur": "#716043", labo: "#6a1b9a", secondaire: "#b34000", fragile: "#b34000" };

export default function Sources() {
  const tri = [...sources].sort((a, b) => ORDRE.indexOf(a.fiabilite) - ORDRE.indexOf(b.fiabilite));
  return (
    <Page>
      <div className="lecture">
        <Fil items={[{ label: "Sources" }]} />
        <H1>Sources</H1>
        <p className="sous">Classées de la plus fiable à la moins fiable. Pour chacune : qui la publie, sa date, et les règles qui la citent.</p>
        {tri.map((s) => {
          const rs = regles.filter((r) => r.citations.some((c) => c.sourceId === s.id));
          return (
            <section key={s.id} className="carte">
              <div className="src-meta">
                <TagDiscret txt={FIABILITE[s.fiabilite]} dot={POINT[s.fiabilite] ?? "#666"} />
                <span>{s.datePage} · lu le {s.luLe.split("-").reverse().join("/")}</span>
              </div>
              <div className="src-titre">
                <a href={s.url} target="_blank" rel="noopener noreferrer">{s.titre} ↗</a>
              </div>
              <div style={{ fontSize: 15, color: "#3a3a3a" }}>{s.organisme}</div>
              {s.note && <div className="muted" style={{ marginTop: 6 }}>{s.note}</div>}
              {rs.length > 0 && (
                <div className="voir">
                  Citée par :{" "}
                  {rs.map((r, k) => (
                    <span key={r.id}>{k > 0 && ", "}<Link href={`/theme/${r.theme}/#${r.id.toLowerCase()}`}>{r.id}</Link></span>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </Page>
  );
}
