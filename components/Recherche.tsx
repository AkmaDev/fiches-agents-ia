"use client";
import { useMemo, useState } from "react";
import { regles, sourceById } from "@/lib/data";
import RegleCard from "@/components/RegleCard";

const sansAccent = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export default function Recherche() {
  const [q, setQ] = useState("");
  const res = useMemo(() => {
    const t = sansAccent(q.trim());
    if (t.length < 2) return [];
    return regles.filter((r) =>
      sansAccent([r.id, r.enonce, r.pourquoi, ...r.citations.flatMap((c) => [c.extrait, c.traductionFr ?? "", sourceById[c.sourceId]?.organisme ?? ""])].join(" ")).includes(t)
    );
  }, [q]);
  return (
    <div>
      <label htmlFor="recherche" className="legende-titre" style={{ display: "block", marginBottom: 8 }}>Chercher dans les fiches</label>
      <input
        id="recherche"
        className="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Un mot, une règle, une source (ex. : facture, Microsoft, journaux)"
      />
      {q.trim().length >= 2 && <p className="muted" style={{ marginTop: 10 }}>{res.length} règle(s)</p>}
      {res.map((r) => <RegleCard key={r.id} r={r} montrerTheme />)}
    </div>
  );
}
