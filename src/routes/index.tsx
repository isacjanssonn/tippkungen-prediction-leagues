import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronRight, Flame } from "lucide-react";
import { MATCHES, SPORTS, type Match, type Sport } from "@/lib/demo-data";
import { MatchCard } from "@/components/tipp/MatchCard";
import { PredictSheet } from "@/components/tipp/PredictSheet";
import { Crown } from "@/components/tipp/Crown";
import { fmt, useTipp } from "@/lib/tipp-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tippkungen – Hem" },
      { name: "description", content: "Kommande matcher och resultat. Tippa med virtuella poäng." },
      { property: "og:title", content: "Tippkungen" },
      { property: "og:description", content: "Tippa sport med vänner – helt utan riktiga pengar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { name, balance, predictions } = useTipp();
  const [sport, setSport] = useState<Sport | "alla">("alla");
  const [tab, setTab] = useState<"kommande" | "resultat">("kommande");
  const [active, setActive] = useState<Match | null>(null);
  const list = MATCHES.filter((m) => (sport === "alla" || m.sport === sport) && (tab === "resultat" ? m.status === "avslutad" : m.status !== "avslutad"));
  const open = predictions.filter((p) => MATCHES.find((m) => m.id === p.matchId)?.status !== "avslutad").length;

  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-3xl border border-gold/20 bg-hero p-5">
        <Crown className="absolute -right-4 -top-2 h-28 w-28 text-gold opacity-10" />
        <p className="text-sm text-muted-foreground">Hej, {name.split(" ")[0]} 👑</p>
        <p className="mt-1 font-display text-4xl font-bold">{fmt(balance)} <span className="text-lg text-gold">poäng</span></p>
        <div className="mt-4 flex gap-2 text-xs">
          <span className="rounded-full bg-background/40 px-3 py-1">{open} aktiva tips</span>
          <span className="flex items-center gap-1 rounded-full bg-background/40 px-3 py-1"><Flame className="h-3 w-3 text-gold" /> Plats #4 i Sverige</span>
        </div>
      </section>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {[{ id: "alla" as const, label: "Alla", emoji: "🏆" }, ...SPORTS].map((s) => (
          <button key={s.id} onClick={() => setSport(s.id)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium ${sport === s.id ? "border-gold bg-gold text-primary-foreground" : "border-border bg-card text-muted-foreground"}`}>
            {s.emoji} {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 rounded-xl bg-card p-1">
        {(["kommande", "resultat"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`rounded-lg py-2 text-sm font-semibold capitalize ${tab === t ? "bg-secondary text-gold" : "text-muted-foreground"}`}>
            {t === "kommande" ? "Kommande" : "Resultat"}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {list.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">Inga matcher här just nu.</p>}
        {list.map((m) => (
          <MatchCard key={m.id} match={m} onPick={setActive} picked={predictions.some((p) => p.matchId === m.id)} />
        ))}
      </div>

      <Link to="/ligor" className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
        <span><span className="block font-semibold">Utmana dina vänner</span><span className="text-xs text-muted-foreground">Skapa en privat liga på några sekunder</span></span>
        <ChevronRight className="h-5 w-5 text-gold" />
      </Link>
      {active && <PredictSheet match={active} onClose={() => setActive(null)} />}
    </div>
  );
}
