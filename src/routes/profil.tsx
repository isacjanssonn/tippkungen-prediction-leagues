import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Pencil, ShieldCheck } from "lucide-react";
import { MATCHES } from "@/lib/demo-data";
import { settle, START_POINTS } from "@/lib/scoring";
import { fmt, useTipp } from "@/lib/tipp-store";
import { Crown } from "@/components/tipp/Crown";

export const Route = createFileRoute("/profil")({
  head: () => ({
    meta: [
      { title: "Profil – Tippkungen" },
      { name: "description", content: "Din profil och statistik på Tippkungen." },
      { property: "og:title", content: "Profil – Tippkungen" },
      { property: "og:description", content: "Statistik, träffsäkerhet och poäng." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Profil,
});

function Profil() {
  const { name, setName, balance, predictions, leagues } = useTipp();
  const [edit, setEdit] = useState(false);
  const settled = predictions.map((p) => settle(p, MATCHES.find((m) => m.id === p.matchId)!)).filter((s) => s !== null);
  const wins = settled.filter((s) => s.winnerOk).length;
  const exact = settled.filter((s) => s.exactOk).length;
  const stats = [
    { label: "Poäng", value: fmt(balance) },
    { label: "Resultat", value: `${balance - START_POINTS >= 0 ? "+" : ""}${fmt(balance - START_POINTS)}` },
    { label: "Träffsäkerhet", value: settled.length ? `${Math.round((wins / settled.length) * 100)}%` : "–" },
    { label: "Exakta resultat", value: String(exact) },
    { label: "Tips totalt", value: String(predictions.length) },
    { label: "Ligor", value: String(leagues.filter((l) => l.mine).length) },
  ];
  return (
    <div className="space-y-5">
      <section className="flex flex-col items-center rounded-3xl border border-gold/20 bg-hero p-6 text-center">
        <div className="relative grid h-20 w-20 place-items-center rounded-full bg-gold-gradient font-display text-3xl font-bold text-primary-foreground shadow-gold">
          {name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
          <Crown className="absolute -top-5 h-7 w-7 text-gold" />
        </div>
        {edit ? (
          <input autoFocus value={name} onChange={(e) => setName(e.target.value)} onBlur={() => setEdit(false)} aria-label="Namn"
            className="mt-3 rounded-lg border border-gold bg-secondary px-3 py-1 text-center font-display text-2xl font-bold outline-hidden" />
        ) : (
          <button onClick={() => setEdit(true)} className="mt-3 flex items-center gap-2 font-display text-2xl font-bold">{name} <Pencil className="h-4 w-4 text-muted-foreground" /></button>
        )}
        <p className="text-sm text-gold">Guldtippare · Plats #4 i Sverige</p>
      </section>
      <div className="grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="font-display text-2xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-border bg-card p-4 text-sm">
        <h2 className="mb-2 font-semibold text-gold">Så får du poäng</h2>
        <ul className="space-y-1 text-muted-foreground">
          <li>• Rätt vinnare: insats × odds tillbaka</li>
          <li>• Exakt resultat: +500 bonuspoäng</li>
          <li>• Alla börjar med {fmt(START_POINTS)} poäng</li>
        </ul>
      </div>
      <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground"><ShieldCheck className="h-4 w-4 text-gold" /> Endast virtuella poäng. Inga insättningar, uttag eller spel om pengar.</p>
    </div>
  );
}
