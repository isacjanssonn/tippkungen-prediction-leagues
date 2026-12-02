import { SPORTS, type Match } from "@/lib/demo-data";

export function SportTag({ match }: { match: Match }) {
  const s = SPORTS.find((x) => x.id === match.sport);
  return (
    <span className="text-xs font-medium text-muted-foreground">
      {s?.emoji} {match.league}
    </span>
  );
}

export function MatchCard({ match, onPick, picked }: { match: Match; onPick?: (m: Match) => void; picked?: boolean }) {
  const done = match.status === "avslutad";
  return (
    <article className="rounded-2xl border border-border bg-card p-4 shadow-card">
      <div className="mb-3 flex items-center justify-between">
        <SportTag match={match} />
        {match.status === "live" ? (
          <span className="flex items-center gap-1 rounded-full bg-destructive/15 px-2 py-0.5 text-[10px] font-bold uppercase text-destructive">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-destructive" /> Live
          </span>
        ) : (
          <span className="text-xs text-muted-foreground">{done ? "Slutresultat" : match.when}</span>
        )}
      </div>
      {match.home ? (
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
          <p className="truncate font-display text-lg font-semibold">{match.home}</p>
          <p className="font-display text-xl font-bold text-gold">
            {done && match.result ? `${match.result.home} – ${match.result.away}` : "vs"}
          </p>
          <p className="truncate text-right font-display text-lg font-semibold">{match.away}</p>
        </div>
      ) : (
        <p className="font-display text-lg font-semibold">
          {match.title}
          {done && match.result && (
            <span className="block text-sm font-normal text-gold">
              Vinnare: {match.options.find((o) => o.id === match.result?.winner)?.label}
            </span>
          )}
        </p>
      )}
      {!done && onPick && (
        <div className="mt-4 flex items-center gap-2">
          <div className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto">
            {match.options.slice(0, 3).map((o) => (
              <span key={o.id} className="shrink-0 rounded-lg bg-secondary px-2 py-1 text-xs">
                <span className="text-muted-foreground">{o.id.length <= 1 ? o.id : o.label.split(" ").pop()}</span>{" "}
                <span className="font-semibold">{o.odds.toFixed(2)}</span>
              </span>
            ))}
          </div>
          <button onClick={() => onPick(match)}
            className="shrink-0 rounded-lg bg-gold-gradient px-4 py-2 text-sm font-bold text-primary-foreground shadow-gold">
            {picked ? "Tippa igen" : "Tippa"}
          </button>
        </div>
      )}
    </article>
  );
}
