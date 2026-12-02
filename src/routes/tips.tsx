import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MATCHES } from "@/lib/demo-data";
import { settle } from "@/lib/scoring";
import { fmt, useTipp } from "@/lib/tipp-store";
import { SportTag } from "@/components/tipp/MatchCard";

export const Route = createFileRoute("/tips")({
  head: () => ({
    meta: [
      { title: "Mina tips – Tippkungen" },
      { name: "description", content: "Dina aktiva och avgjorda tips." },
      { property: "og:title", content: "Mina tips – Tippkungen" },
      { property: "og:description", content: "Följ dina tips och vinster." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Tips,
});

function Tips() {
  const { predictions } = useTipp();
  const [tab, setTab] = useState<"aktiva" | "avgjorda">("aktiva");
  const items = predictions
    .map((p) => { const m = MATCHES.find((x) => x.id === p.matchId)!; return { p, m, s: settle(p, m) }; })
    .filter(({ s }) => (tab === "aktiva" ? !s : !!s));

  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl font-bold">Mina tips</h1>
      <div className="grid grid-cols-2 rounded-xl bg-card p-1">
        {(["aktiva", "avgjorda"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-lg py-2 text-sm font-semibold ${tab === t ? "bg-secondary text-gold" : "text-muted-foreground"}`}>
            {t === "aktiva" ? "Aktiva" : "Avgjorda"}
          </button>
        ))}
      </div>
      {items.length === 0 && <p className="py-10 text-center text-sm text-muted-foreground">Inga tips här ännu – tippa en match på Hem.</p>}
      <ul className="space-y-3">
        {items.map(({ p, m, s }) => {
          const opt = m.options.find((o) => o.id === p.optionId);
          return (
            <li key={p.id} className="rounded-2xl border border-border bg-card p-4">
              <div className="flex items-center justify-between"><SportTag match={m} />
                {s ? (
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${s.payout > 0 ? "bg-gold/15 text-gold" : "bg-destructive/15 text-destructive"}`}>{s.payout > 0 ? "Vunnen" : "Förlorad"}</span>
                ) : <span className="text-xs text-muted-foreground">{m.when}</span>}
              </div>
              <p className="mt-1 font-display text-lg font-semibold">{m.title}</p>
              <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
                <div><p className="text-muted-foreground">Tips</p><p className="truncate font-semibold">{opt?.label}{p.score ? ` (${p.score.home}–${p.score.away})` : ""}</p></div>
                <div><p className="text-muted-foreground">Insats</p><p className="font-semibold">{fmt(p.stake)} @ {p.odds.toFixed(2)}</p></div>
                <div className="text-right"><p className="text-muted-foreground">{s ? "Utdelning" : "Möjlig vinst"}</p>
                  <p className="font-display text-base font-bold text-gold">{fmt(s ? s.payout : Math.round(p.stake * p.odds))}</p></div>
              </div>
              {s?.exactOk && <p className="mt-2 text-xs font-semibold text-gold">👑 Exakt resultat! +500 bonus</p>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
