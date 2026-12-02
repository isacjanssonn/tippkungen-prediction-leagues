import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { LEAGUES, MATCHES, type League } from "./demo-data";
import { settle, START_POINTS, type Prediction } from "./scoring";

type Store = {
  name: string;
  setName: (n: string) => void;
  predictions: Prediction[];
  leagues: League[];
  balance: number;
  addPrediction: (p: Omit<Prediction, "id">) => void;
  createLeague: (name: string) => League;
  joinLeague: (code: string) => boolean;
};

const Ctx = createContext<Store | null>(null);

const SEED: Prediction[] = [
  { id: "s1", matchId: "r1", optionId: "1", stake: 1000, odds: 2.3, score: { home: 2, away: 1 } },
  { id: "s2", matchId: "r2", optionId: "1", stake: 500, odds: 1.9 },
  { id: "s3", matchId: "r4", optionId: "ver", stake: 800, odds: 2.0 },
];

export function TippProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState("Isac Jansson");
  const [predictions, setPredictions] = useState<Prediction[]>(SEED);
  const [leagues, setLeagues] = useState<League[]>(LEAGUES);

  const balance = useMemo(() => {
    let b = START_POINTS;
    for (const p of predictions) {
      b -= p.stake;
      const m = MATCHES.find((x) => x.id === p.matchId);
      const s = m ? settle(p, m) : null;
      if (s) b += s.payout;
    }
    return b;
  }, [predictions]);

  const value: Store = {
    name, setName, predictions, leagues, balance,
    addPrediction: (p) => setPredictions((prev) => [{ ...p, id: `p${prev.length + 1}-${p.matchId}` }, ...prev]),
    createLeague: (n) => {
      const code = n.replace(/[^a-zA-Z]/g, "").slice(0, 4).toUpperCase().padEnd(4, "X") + String(leagues.length + 10);
      const l: League = { id: `l${leagues.length + 1}`, name: n, code, memberIds: [], mine: true };
      setLeagues((prev) => [...prev, l]);
      return l;
    },
    joinLeague: (code) => {
      const found = leagues.find((l) => l.code === code.trim().toUpperCase());
      if (!found) return false;
      setLeagues((prev) => prev.map((l) => (l.id === found.id ? { ...l, mine: true } : l)));
      return true;
    },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTipp() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useTipp utanför TippProvider");
  return c;
}

export const fmt = (n: number) => n.toLocaleString("sv-SE");
