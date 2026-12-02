import { Crown } from "./Crown";
import { fmt } from "@/lib/tipp-store";

export type Row = { id: string; name: string; initials: string; points: number; me?: boolean };

export function Leaderboard({ rows }: { rows: Row[] }) {
  const sorted = [...rows].sort((a, b) => b.points - a.points);
  return (
    <ol className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
      {sorted.map((r, i) => (
        <li key={r.id} className={`grid grid-cols-[2rem_auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 ${r.me ? "bg-gold/10" : ""}`}>
          <span className={`font-display text-lg font-bold ${i < 3 ? "text-gold" : "text-muted-foreground"}`}>{i + 1}</span>
          <span className="relative grid h-9 w-9 place-items-center rounded-full bg-secondary text-xs font-bold">
            {r.initials}
            {i === 0 && <Crown className="absolute -top-3 h-4 w-4 text-gold" />}
          </span>
          <span className="truncate text-sm font-medium">{r.name}{r.me && <span className="ml-1 text-gold">(du)</span>}</span>
          <span className="font-semibold tabular-nums">{fmt(r.points)}</span>
        </li>
      ))}
    </ol>
  );
}
