import { describe, it, expect } from "vitest";
import { settle } from "./scoring";
import { MATCHES } from "./demo-data";

const m = MATCHES.find((x) => x.id === "r1")!; // Hammarby 2-1, winner "1", odds 2.3

describe("settle", () => {
  it("pays stake × odds for correct winner", () => {
    expect(settle({ id: "a", matchId: "r1", optionId: "1", stake: 1000, odds: 2.3 }, m)?.payout).toBe(2300);
  });
  it("adds 500 bonus for exact score", () => {
    expect(settle({ id: "a", matchId: "r1", optionId: "1", stake: 1000, odds: 2.3, score: { home: 2, away: 1 } }, m)?.payout).toBe(2800);
  });
  it("pays nothing for wrong winner", () => {
    expect(settle({ id: "a", matchId: "r1", optionId: "2", stake: 1000, odds: 3 }, m)?.payout).toBe(0);
  });
  it("is unsettled for upcoming matches", () => {
    expect(settle({ id: "a", matchId: "m1", optionId: "1", stake: 100, odds: 1.85 }, MATCHES[0]!)).toBeNull();
  });
});
