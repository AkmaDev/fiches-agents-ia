"use client";
import { useState } from "react";
import Link from "next/link";
import { citationsPubliees, FIABILITE, lienPassage, Regle, regleById, solidite, sourceById, themeBySlug } from "@/lib/data";
import { TagEtiquette, TagSolidite } from "@/components/ui";

export default function RegleCard({ r, montrerTheme = false }: { r: Regle; montrerTheme?: boolean }) {
  const [copie, setCopie] = useState<string | null>(null);
  const flash = (k: string) => { setCopie(k); setTimeout(() => setCopie(null), 1500); };
  const copier = (txt: string, k: string) => navigator.clipboard?.writeText(txt).then(() => flash(k)).catch(() => {});
  const ancre = r.id.toLowerCase();
  const cits = citationsPubliees(r);

  return (
    <article id={ancre} className="carte">
      <div className="carte-tete">
        <span className="carte-id mono">{r.id}</span>
        <TagSolidite n={solidite(r)} />
        <TagEtiquette e={r.etiquette} />
        {montrerTheme && <Link href={`/theme/${r.theme}/#${ancre}`} className="carte-theme">{themeBySlug[r.theme]?.titre}</Link>}
        <button className="lien-btn" onClick={() => copier(`${location.origin}/theme/${r.theme}/#${ancre}`, "lien")}>
          {copie === "lien" ? "Lien copié" : "Copier le lien"}
        </button>
      </div>

      <p className="enonce">{r.enonce}</p>

      {cits.map(({ c, i, v }) => {
        const s = sourceById[c.sourceId];
        return (
          <div key={i} className="cit">
            <div className="cit-texte">« {c.extrait} »</div>
            {c.traductionFr && <div className="cit-trad">{c.traductionFr}</div>}
            <div className="cit-meta">
              <strong>{s.organisme}</strong>, « {s.titre} »<br />
              Section : {c.section} · {FIABILITE[s.fiabilite]}
              {v?.statut === "trouvé" && <> · <span className="ok">✓ extrait vérifié le {v.date.split("-").reverse().join("/")}</span></>}
              {v?.statut === "inaccessible" && <> · <span className="alerte">page non vérifiable automatiquement</span></>}
            </div>
            <div className="cit-actions">
              <a href={lienPassage(s.url, c.extrait)} target="_blank" rel="noopener noreferrer" className="btn">Voir le passage ↗</a>
              <button className="lien-btn" style={{ marginLeft: 0 }} onClick={() => copier(c.extrait, `x${i}`)}>
                {copie === `x${i}` ? "Extrait copié" : "Copier l'extrait (pour Ctrl+F)"}
              </button>
            </div>
          </div>
        );
      })}

      <p className="pourquoi"><strong>Pourquoi : </strong>{r.pourquoi}</p>
      {r.voirAussi.length > 0 && (
        <p className="voir">
          Voir aussi :{" "}
          {r.voirAussi.filter((id) => regleById[id]).map((id, k) => (
            <span key={id}>{k > 0 && ", "}<Link href={`/theme/${regleById[id].theme}/#${id.toLowerCase()}`}>{id}</Link></span>
          ))}
        </p>
      )}
    </article>
  );
}
