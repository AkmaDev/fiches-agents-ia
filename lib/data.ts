import reglesRaw from "@/data/regles.json";
import sourcesRaw from "@/data/sources.json";
import themesRaw from "@/data/themes.json";
import journalRaw from "@/data/journal.json";
import verifRaw from "@/data/verification.json";

export type Fiabilite = "officiel" | "praticien" | "éditeur" | "secondaire" | "fragile" | "labo";
export type Etiquette = "sourcé" | "déduction" | "labo" | "à vérifier";

export type Source = {
  id: string; titre: string; organisme: string; url: string;
  datePage: string; fiabilite: Fiabilite; note: string; luLe: string;
};
export type Citation = { sourceId: string; section: string; extrait: string; traductionFr?: string };
export type Regle = {
  id: string; theme: string; enonce: string; etiquette: Etiquette;
  citations: Citation[]; pourquoi: string; voirAussi: string[];
};
export type Theme = { slug: string; titre: string; resume: string };
export type Verif = { statut: "trouvé" | "absent" | "inaccessible"; date: string };

export const regles = reglesRaw as Regle[];
export const sources = sourcesRaw as Source[];
export const themes = themesRaw as Theme[];
export const journal = journalRaw as { date: string; texte: string }[];
const verif = verifRaw as Record<string, Verif>;

export const sourceById = Object.fromEntries(sources.map((s) => [s.id, s])) as Record<string, Source>;
export const regleById = Object.fromEntries(regles.map((r) => [r.id, r])) as Record<string, Regle>;
export const themeBySlug = Object.fromEntries(themes.map((t) => [t.slug, t])) as Record<string, Theme>;

export function verification(regleId: string, i: number): Verif | undefined {
  return verif[`${regleId}#${i}`];
}

/** Règles publiées : on retire toute citation dont l'extrait est « absent » de sa page. */
export function citationsPubliees(r: Regle): { c: Citation; i: number; v?: Verif }[] {
  return r.citations
    .map((c, i) => ({ c, i, v: verification(r.id, i) }))
    .filter(({ v }) => v?.statut !== "absent");
}

const RANG: Record<Fiabilite, number> = { officiel: 4, praticien: 3, "éditeur": 2, labo: 2, secondaire: 1, fragile: 1 };
export const SOLIDITE: Record<number, [string, string, string, string]> = {
  4: ["Très solide", "#18753c", "#b8fec9", "Au moins une source officielle (gouvernement, documentation de l'éditeur sur son propre produit), citation vérifiée."],
  3: ["Solide", "#0063cb", "#e8edff", "Meilleure source : un praticien qui publie une méthode détaillée."],
  2: ["À recouper", "#716043", "#feecc2", "Meilleure source : un éditeur qui vend une solution, ou notre labo (un seul terrain)."],
  1: ["Fragile", "#b34000", "#ffe9e6", "Meilleure source : un résumé de seconde main ou un site qui signale lui-même ses erreurs."],
  0: ["Raisonnement", "#666", "#eee", "Aucune source ne le dit : c'est une déduction, à valider sur le terrain."],
};

export function solidite(r: Regle): number {
  const pub = citationsPubliees(r);
  if (pub.length === 0) return r.etiquette === "labo" ? 2 : 0;
  return Math.max(...pub.map(({ c }) => RANG[sourceById[c.sourceId]?.fiabilite ?? "fragile"]));
}

export const ETIQUETTE: Record<Etiquette, [string, string, string, string]> = {
  "sourcé": ["Sourcé", "#0063cb", "#e8edff", "La règle est écrite dans la source citée. Clique sur « Voir le passage » pour la lire."],
  "déduction": ["Déduction", "#716043", "#feecc2", "Raisonnement à partir des sources ou du labo. Aucune source ne le dit telle quelle."],
  "labo": ["Labo", "#6a1b9a", "#f3e5f5", "Observé lors d'un test réel (FinBot, 7 décembre 2026) : un seul terrain, cas cachés par nous."],
  "à vérifier": ["À vérifier", "#b34000", "#ffe9e6", "Source fragile ou passage incomplet : ne pas citer sans revérifier."],
};

export const FIABILITE: Record<Fiabilite, string> = {
  officiel: "Officiel",
  praticien: "Praticien",
  "éditeur": "Éditeur (vend une solution)",
  secondaire: "Seconde main",
  fragile: "Fragile",
  labo: "Labo personnel",
};

const QUOTE = /['’"«»]/;
function enc(s: string) {
  return encodeURIComponent(s).replace(/-/g, "%2D");
}
/** Lien qui ouvre la page source et surligne l'extrait (fragment de texte #:~:text=). */
export function lienPassage(url: string, extrait: string): string {
  const mots = extrait.replace(/[.:;]+$/, "").split(/\s+/).filter(Boolean);
  if (mots.length <= 8 && !QUOTE.test(extrait)) return `${url}#:~:text=${enc(mots.join(" "))}`;
  // Début : 4 premiers mots consécutifs sans apostrophe ; fin : 3 derniers mots sans apostrophe.
  const ok = (w: string) => !QUOTE.test(w);
  let s = 0;
  while (s + 4 <= mots.length && !mots.slice(s, s + 4).every(ok)) s++;
  let e = mots.length;
  while (e - 3 >= s + 4 && !mots.slice(e - 3, e).every(ok)) e--;
  if (s + 4 > mots.length) return url;
  const debut = mots.slice(s, s + 4).join(" ");
  const fin = e - 3 >= s + 4 ? mots.slice(e - 3, e).join(" ") : "";
  return `${url}#:~:text=${enc(debut)}${fin ? "," + enc(fin) : ""}`;
}
