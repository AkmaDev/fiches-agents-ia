# Fiches agents IA

Des fiches de révision pour repérer et inventorier les agents IA qui tournent dans une organisation, qu'ils soient déclarés ou non.
Chaque règle renvoie au passage exact de sa source, et chaque extrait cité est vérifié automatiquement sur la page d'origine.

**Site : https://fiches-agents-ia.vercel.app**

![Accueil du site](docs/captures/accueil.png)

## Pourquoi ce site

Quand on lit beaucoup sur un sujet nouveau, on finit par mélanger ce qu'une source dit vraiment, ce qu'on en a déduit et ce qu'un outil a montré.
Ces fiches séparent les trois. Une règle sourcée cite la phrase qui la porte, une déduction est présentée comme telle, un résultat de labo aussi.

## Ce que contient une fiche

![Exemple de fiche](docs/captures/fiche.png)

- **L'énoncé** de la règle, en une phrase.
- **La solidité**, calculée d'après la meilleure source citée (officielle, praticien, éditeur, labo, fragile, ou aucune source).
- **L'étiquette**, qui dit d'où vient la règle : sourcée, déduction, labo ou à vérifier.
- **L'extrait** de la source, mot pour mot, avec l'organisme, le titre, la section et la date de vérification.
- **« Voir le passage »** ouvre la page source et surligne la phrase citée (fragment de texte `#:~:text=`).
- **Pourquoi** la règle compte, et les règles liées.

Le site se lit aussi bien sur téléphone que sur ordinateur.

<img src="docs/captures/mobile.png" alt="Vue mobile d'une page de thème" width="300">

## Les thèmes

| Thème | Contenu |
|---|---|
| Où chercher | Les sources qui révèlent des agents : dépense, réseau, no-code, consoles. |
| De la trace à l'agent | Passer d'un indice à un agent identifié, avec un propriétaire. |
| Réconcilier | Comparer ce qui est déclaré et ce qui tourne, et lire les écarts. |
| Les champs du registre | Ce qu'une fiche d'agent doit contenir, et pourquoi. |
| Certitude et preuves | Noter son niveau de certitude, prioriser, protéger les preuves. |
| Prévenir | Rendre difficile l'existence d'agents non inscrits. |
| Identité et accès | Une identité par agent, des droits minimaux, des outils approuvés. |
| Journaux et surveillance | Garder des traces fiables et comparer l'attendu au réel. |
| Lire un outil avant de le croire | Ce que les outils de découverte voient et ratent (labo). |
| Angles morts | Ce que personne ne voit, et pourquoi le registre et les entretiens restent indispensables. |

## Les sources principales

- Le guide *Adoption prudente de l'IA agentive* du Centre canadien pour la cybersécurité, coécrit avec l'ACSC, la CISA, la NSA, le NCSC-NZ et le NCSC-UK.
- La documentation Microsoft Learn (Power Platform, Agent 365, Entra) et le tutoriel de découverte de l'Agent Governance Toolkit.
- L'inventaire fédéral américain des usages de l'IA publié par l'OMB.
- Le runbook de découverte des agents fantômes de Digital Thought Disruption.
- Le guide d'inventaire de Prefactor.
- Un labo personnel sur OWASP FinBot (décembre 2026), étiqueté comme tel.

La liste complète, classée par fiabilité, est sur la page [Sources](https://fiches-agents-ia.vercel.app/sources/).

## Comment les citations sont vérifiées

`scripts/verifier-citations.mjs` télécharge chaque page source, normalise le texte (espaces, apostrophes, tirets) et y cherche l'extrait cité.
Le résultat va dans `data/verification.json` : trouvé, absent ou page inaccessible, avec la date.
Un extrait absent n'est pas publié tant qu'il n'est pas corrigé.

```bash
npm install
node scripts/verifier-citations.mjs   # vérifie les 50 extraits
npm run dev                           # site en local sur http://localhost:3000
npm run build                         # export statique dans out/
```

## Limites

- Une citation vérifiée prouve que la source le dit, pas que c'est vrai partout.
- Les pages évoluent, la date de vérification compte.
- Certains sites ignorent le surlignage des fragments de texte, dont celui du gouvernement canadien. Dans ce cas, le bouton « Copier l'extrait » permet de retrouver la phrase avec Ctrl+F.
- Le labo est un seul terrain, avec des cas cachés par nous-mêmes.

## Structure

```
data/        règles, sources, thèmes, journal, résultats de vérification (JSON)
scripts/     vérification automatique des citations
app/         pages Next.js 14 (accueil, thème, sources, méthode)
components/  carte de règle, recherche, éléments d'interface
lib/         chargement des données, calcul de la solidité, liens vers les passages
```

Le contenu vit entièrement dans `data/`. Ajouter une règle revient à ajouter une entrée dans `data/regles.json`, puis à relancer la vérification.

## Auteurs

Fiches tenues par Manassé AKPOVI, rédigées avec l'aide de Claude (Anthropic).
Le design reprend celui d'un projet précédent, le SDTE, et s'inspire de la structure de lecture de canada.ca.
