import { Fragment } from "react";
import Link from "next/link";
import { ETIQUETTE, Etiquette, regles, SOLIDITE, solidite, themes } from "@/lib/data";
import { Box, H2, TagEtiquette, TagSolidite } from "@/components/ui";
import Recherche from "@/components/Recherche";
import RegleCard from "@/components/RegleCard";

export default function Accueil() {
  const tresSolides = regles.filter((r) => solidite(r) === 4);
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <span className="hero-badge">Fiches de révision</span>
          <h1>Repérer et inventorier les agents IA d'une organisation</h1>
          <p className="lead serif">Chaque règle renvoie au passage exact de sa source.</p>
          <p className="intro">
            Des règles courtes pour trouver les agents IA qui tournent déjà, déclarés ou non, les inscrire dans un registre et garder des preuves.
            Chaque règle affiche sa <strong>solidité</strong> et son <strong>étiquette</strong>.
          </p>
        </div>
      </section>

      <main className="main">
        <div className="lecture"><Recherche /></div>

        <H2 id="themes">Les thèmes</H2>
        <div className="grille">
          {themes.map((t) => {
            const rs = regles.filter((r) => r.theme === t.slug);
            return (
              <Link key={t.slug} href={`/theme/${t.slug}/`} className="tuile">
                <div className="t">{t.titre}</div>
                <div className="r">{t.resume}</div>
                <div className="n">{rs.length} règles · {rs.filter((r) => solidite(r) === 4).length} très solides</div>
              </Link>
            );
          })}
        </div>

        <div className="lecture">
          <H2>Comment lire une fiche</H2>
          <Box>
            <p className="legende-titre">Solidité : la meilleure source de la règle</p>
            <div className="legende">
              {[4, 3, 2, 1, 0].map((n) => (
                <Fragment key={n}><TagSolidite n={n} /><span>{SOLIDITE[n][3]}</span></Fragment>
              ))}
            </div>
            <p className="legende-titre second">Étiquette : d'où vient la règle</p>
            <div className="legende">
              {(Object.keys(ETIQUETTE) as Etiquette[]).map((e) => (
                <Fragment key={e}><TagEtiquette e={e} /><span>{ETIQUETTE[e][3]}</span></Fragment>
              ))}
            </div>
          </Box>

          <H2 id="tres-solides">Les {tresSolides.length} règles les plus solides</H2>
          <p className="sous">Celles qui s'appuient sur au moins une source officielle dont l'extrait a été vérifié. À apprendre en premier.</p>
          {tresSolides.map((r) => <RegleCard key={r.id} r={r} montrerTheme />)}
        </div>
      </main>
    </>
  );
}
