import { useState } from "react";
import { X, Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import type { Match } from "@/lib/demo-data";
import { EXACT_SCORE_BONUS } from "@/lib/scoring";
import { fmt, useTipp } from "@/lib/tipp-store";
import { SportTag } from "./MatchCard";

const STAKES = [100, 250, 500, 1000];

export function PredictSheet({ match, onClose }: { match: Match; onClose: () => void }) {
  const { balance, addPrediction } = useTipp();
  const [optionId, setOptionId] = useState<string>("");
  const [stake, setStake] = useState(250);
  const [withScore, setWithScore] = useState(false);
  const [home, setHome] = useState(1);
  const [away, setAway] = useState(0);
  const opt = match.options.find((o) => o.id === optionId);
  const tooMuch = stake > balance;

  const submit = () => {
    if (!opt || tooMuch) return;
    addPrediction({ matchId: match.id, optionId: opt.id, stake, odds: opt.odds, ...(withScore ? { score: { home, away } } : {}) });
    toast.success("Tips lagt!", { description: `${opt.label} · ${fmt(stake)} poäng` });
    onClose();
  };

  const Counter = ({ label, v, set }: { label: string; v: number; set: (n: number) => void }) => (
    <div className="flex flex-col items-center gap-2">
      <span className="max-w-[8rem] truncate text-xs text-muted-foreground">{label}</span>
      <div className="flex items-center gap-3">
        <button aria-label={`Minska ${label}`} onClick={() => set(Math.max(0, v - 1))} className="grid h-8 w-8 place-items-center rounded-full bg-secondary"><Minus className="h-4 w-4" /></button>
        <span className="w-8 text-center font-display text-3xl font-bold">{v}</span>
        <button aria-label={`Öka ${label}`} onClick={() => set(v + 1)} className="grid h-8 w-8 place-items-center rounded-full bg-secondary"><Plus className="h-4 w-4" /></button>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-background/70 backdrop-blur-sm" onClick={onClose}>
      <div role="dialog" aria-label="Lägg tips" onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-3xl border-t border-gold/30 bg-card p-5 pb-8 animate-in slide-in-from-bottom">
        <div className="mb-4 flex items-start justify-between">
          <div><SportTag match={match} /><h2 className="font-display text-2xl font-bold">{match.title}</h2></div>
          <button aria-label="Stäng" onClick={onClose} className="rounded-full bg-secondary p-2"><X className="h-4 w-4" /></button>
        </div>

        <p className="mb-2 text-sm font-semibold">Vem vinner?</p>
        <div className="grid grid-cols-2 gap-2">
          {match.options.map((o) => (
            <button key={o.id} onClick={() => setOptionId(o.id)}
              className={`rounded-xl border p-3 text-left transition-colors ${optionId === o.id ? "border-gold bg-gold/10" : "border-border bg-secondary"}`}>
              <span className="block truncate text-sm font-medium">{o.label}</span>
              <span className="font-display text-lg font-bold text-gold">{o.odds.toFixed(2)}</span>
            </button>
          ))}
        </div>

        <p className="mb-2 mt-5 text-sm font-semibold">Insats <span className="font-normal text-muted-foreground">(saldo {fmt(balance)})</span></p>
        <div className="grid grid-cols-4 gap-2">
          {STAKES.map((s) => (
            <button key={s} onClick={() => setStake(s)}
              className={`rounded-lg border py-2 text-sm font-semibold ${stake === s ? "border-gold bg-gold/10 text-gold" : "border-border bg-secondary"}`}>{fmt(s)}</button>
          ))}
        </div>

        {match.exactScore && (
          <div className="mt-5 rounded-2xl border border-border bg-secondary/50 p-4">
            <label className="flex items-center justify-between text-sm font-semibold">
              Tippa exakt resultat <span className="text-xs font-normal text-gold">+{EXACT_SCORE_BONUS} bonus</span>
              <input type="checkbox" checked={withScore} onChange={(e) => setWithScore(e.target.checked)} className="ml-2 h-5 w-5 accent-[var(--gold)]" />
            </label>
            {withScore && (
              <div className="mt-4 flex items-center justify-around">
                <Counter label={match.home ?? "Hemma"} v={home} set={setHome} />
                <span className="text-muted-foreground">–</span>
                <Counter label={match.away ?? "Borta"} v={away} set={setAway} />
              </div>
            )}
          </div>
        )}

        <div className="mt-5 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Möjlig vinst</span>
          <span className="font-display text-2xl font-bold text-gold">{opt ? fmt(Math.round(stake * opt.odds)) : "–"} p</span>
        </div>
        <button disabled={!opt || tooMuch} onClick={submit}
          className="mt-4 w-full rounded-xl bg-gold-gradient py-3.5 font-bold text-primary-foreground shadow-gold disabled:opacity-40">
          {tooMuch ? "För få poäng" : opt ? "Bekräfta tips" : "Välj vinnare"}
        </button>
        <p className="mt-3 text-center text-[11px] text-muted-foreground">Endast virtuella poäng – inga riktiga pengar.</p>
      </div>
    </div>
  );
}
