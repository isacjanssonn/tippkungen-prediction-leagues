import type { Match } from "./demo-data";

export const START_POINTS = 10000;
export const EXACT_SCORE_BONUS = 500;

export type Prediction = {
  id: string;
  matchId: string;
  optionId: string;
  stake: number;
  odds: number;
  score?: { home: number; away: number };
};

/** Returns points paid back for a settled prediction (0 if lost), or null if not settled. */
export function settle(p: Prediction, m: Match): { payout: number; winnerOk: boolean; exactOk: boolean } | null {
  if (m.status !== "avslutad" || !m.result) return null;
  const winnerOk = m.result.winner === p.optionId;
  const exactOk = !!p.score && m.result.home === p.score.home && m.result.away === p.score.away;
  const payout = (winnerOk ? Math.round(p.stake * p.odds) : 0) + (exactOk ? EXACT_SCORE_BONUS : 0);
  return { payout, winnerOk, exactOk };
}
