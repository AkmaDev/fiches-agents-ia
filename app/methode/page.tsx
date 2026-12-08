import { journal } from "@/lib/data";
import { Box, Fil, H1, H2, Page } from "@/components/ui";

export default function Methode() {
  return (
    <Page>
      <div className="lecture">
        <Fil items={[{ label: "Méthode" }]} />
        <H1>Méthode</H1>

        <H2>Pourquoi ce site</H2>
        <p className="p">
          Quand on lit beaucoup sur un sujet nouveau, on finit par mélanger ce qu'une source dit vraiment, ce qu'on en a déduit et ce qu'un outil a montré.
          Ici, chaque règle dit d'où elle vient, et on peut le vérifier en un clic.
        </p>

        <H2>Comment chaque citation est vérifiée</H2>
        <Box>
          <ol className="liste" style={{ marginBottom: 0 }}>
            <li>Un script télécharge chaque page source.</li>
            <li>Il cherche l'extrait cité, mot pour mot (espaces, apostrophes et guillemets normalisés).</li>
            <li>Résultat : « trouvé », « absent » ou « page inaccessible », avec la date.</li>
            <li>Un extrait « absent » n'est pas publié. Il faut le corriger ou étiqueter la règle « à vérifier ».</li>
          </ol>
        </Box>
        <p className="muted" style={{ marginTop: 14, maxWidth: "68ch" }}>
          Le bouton « Voir le passage » utilise les fragments de texte (<code>#:~:text=</code>). Ils fonctionnent dans Chrome, Edge et les versions récentes de Safari.
          Certains sites les ignorent : dans ce cas, utilise « Copier l'extrait », puis Ctrl+F sur la page.
        </p>

        <H2>Limites</H2>
        <ul className="liste">
          <li>Une citation vérifiée prouve que la source le dit, pas que c'est vrai partout.</li>
          <li>Les pages évoluent : la date de vérification compte.</li>
          <li>Le labo est un seul terrain, avec des cas cachés par nous-mêmes.</li>
          <li>Les extraits sont volontairement courts : lis la source entière pour le contexte.</li>
        </ul>

        <H2>Auteurs</H2>
        <p className="p">
          Fiches tenues par Manassé AKPOVI, rédigées avec l'aide de Claude (Anthropic). Les commits portent les deux noms.
        </p>

        <H2>Journal des mises à jour</H2>
        <ul className="liste">
          {journal.map((j) => <li key={j.date + j.texte}><strong>{j.date.split("-").reverse().join("/")}</strong> : {j.texte}</li>)}
        </ul>
      </div>
    </Page>
  );
}
