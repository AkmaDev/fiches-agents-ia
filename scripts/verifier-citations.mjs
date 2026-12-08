// Vérifie que chaque extrait cité figure bien sur la page source.
// Usage : node scripts/verifier-citations.mjs
import { readFileSync, writeFileSync } from "node:fs";

const regles = JSON.parse(readFileSync(new URL("../data/regles.json", import.meta.url), "utf8"));
const sources = JSON.parse(readFileSync(new URL("../data/sources.json", import.meta.url), "utf8"));
const byId = Object.fromEntries(sources.map((s) => [s.id, s]));

const ENT = { nbsp: " ", amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", rsquo: "'", lsquo: "'", ldquo: '"', rdquo: '"', mdash: "-", ndash: "-", hellip: "...", laquo: '"', raquo: '"', oelig: "œ", eacute: "é", egrave: "è", agrave: "à", ccedil: "ç", ecirc: "ê", ocirc: "ô", icirc: "î", ucirc: "û", acirc: "â", ugrave: "ù", times: "x" };
function norm(s) {
  return s
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m)
    .replace(/\n/g, " ")
    .replace(/[\u2018\u2019\u02bc`]/g, "'")
    .replace(/[\u201c\u201d\u00ab\u00bb]/g, '"')
    .replace(/[\u2013\u2014\u2212]/g, "-")
    .replace(/[\u00d7]/g, "x")
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .toLowerCase()
    .trim();
}

const cache = {};
async function page(url) {
  if (!(url in cache)) {
    try {
      const r = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 (fiches-agents-ia verifier)", "accept-language": "fr,en" }, redirect: "follow" });
      cache[url] = r.ok ? norm(await r.text()) : null;
      if (!r.ok) console.log(`  ! ${url} -> HTTP ${r.status}`);
    } catch (e) {
      cache[url] = null;
      console.log(`  ! ${url} -> ${e.message}`);
    }
  }
  return cache[url];
}

const today = new Date().toISOString().slice(0, 10);
const out = {};
let ok = 0, absent = 0, ko = 0;
for (const r of regles) {
  for (const [i, c] of r.citations.entries()) {
    const src = byId[c.sourceId];
    if (!src) { console.log(`?? ${r.id} source inconnue ${c.sourceId}`); continue; }
    const txt = await page(src.url);
    let statut;
    if (txt === null) { statut = "inaccessible"; ko++; }
    else if (txt.includes(norm(c.extrait))) { statut = "trouvé"; ok++; }
    else { statut = "absent"; absent++; }
    out[`${r.id}#${i}`] = { statut, date: today };
    console.log(`${statut.padEnd(12)} ${r.id}#${i}  ${src.id}  « ${c.extrait.slice(0, 70)} »`);
  }
}
writeFileSync(new URL("../data/verification.json", import.meta.url), JSON.stringify(out, null, 2) + "\n");
console.log(`\nTrouvées : ${ok} · Absentes : ${absent} · Pages inaccessibles : ${ko}`);
if (absent) process.exitCode = 1;
