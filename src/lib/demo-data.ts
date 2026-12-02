export type Sport = "fotboll" | "hockey" | "tennis" | "basket" | "motorsport";

export const SPORTS: { id: Sport; label: string; emoji: string }[] = [
  { id: "fotboll", label: "Fotboll", emoji: "⚽" },
  { id: "hockey", label: "Ishockey", emoji: "🏒" },
  { id: "tennis", label: "Tennis", emoji: "🎾" },
  { id: "basket", label: "Basket", emoji: "🏀" },
  { id: "motorsport", label: "Motorsport", emoji: "🏁" },
];

export type Option = { id: string; label: string; odds: number };

export type Match = {
  id: string;
  sport: Sport;
  league: string;
  title: string;
  home?: string;
  away?: string;
  when: string;
  status: "kommande" | "live" | "avslutad";
  options: Option[];
  exactScore: boolean;
  result?: { winner: string; home?: number; away?: number };
};

export const MATCHES: Match[] = [
  { id: "m1", sport: "fotboll", league: "Allsvenskan", title: "Malmö FF – AIK", home: "Malmö FF", away: "AIK", when: "Idag 19:00", status: "kommande", exactScore: true,
    options: [{ id: "1", label: "Malmö FF", odds: 1.85 }, { id: "X", label: "Oavgjort", odds: 3.6 }, { id: "2", label: "AIK", odds: 4.2 }] },
  { id: "m2", sport: "hockey", league: "SHL", title: "Frölunda – Färjestad", home: "Frölunda", away: "Färjestad", when: "Idag 19:30", status: "live", exactScore: true,
    options: [{ id: "1", label: "Frölunda", odds: 2.1 }, { id: "X", label: "Oavgjort", odds: 4.1 }, { id: "2", label: "Färjestad", odds: 2.9 }] },
  { id: "m3", sport: "fotboll", league: "Premier League", title: "Arsenal – Liverpool", home: "Arsenal", away: "Liverpool", when: "Lör 18:30", status: "kommande", exactScore: true,
    options: [{ id: "1", label: "Arsenal", odds: 2.4 }, { id: "X", label: "Oavgjort", odds: 3.4 }, { id: "2", label: "Liverpool", odds: 2.8 }] },
  { id: "m4", sport: "tennis", league: "Stockholm Open", title: "Ymer – Rune", home: "E. Ymer", away: "H. Rune", when: "Fre 15:00", status: "kommande", exactScore: true,
    options: [{ id: "1", label: "E. Ymer", odds: 3.1 }, { id: "2", label: "H. Rune", odds: 1.35 }] },
  { id: "m5", sport: "basket", league: "Basketligan", title: "Norrköping – Södertälje", home: "Norrköping Dolphins", away: "Södertälje Kings", when: "Sön 16:00", status: "kommande", exactScore: true,
    options: [{ id: "1", label: "Norrköping", odds: 1.7 }, { id: "2", label: "Södertälje", odds: 2.15 }] },
  { id: "m6", sport: "motorsport", league: "Formel 1", title: "Abu Dhabis Grand Prix", when: "Sön 14:00", status: "kommande", exactScore: false,
    options: [{ id: "ver", label: "M. Verstappen", odds: 2.2 }, { id: "nor", label: "L. Norris", odds: 3.0 }, { id: "lec", label: "C. Leclerc", odds: 5.5 }, { id: "ham", label: "L. Hamilton", odds: 9.0 }] },
  { id: "m7", sport: "hockey", league: "SHL", title: "Skellefteå – Luleå", home: "Skellefteå", away: "Luleå", when: "Lör 15:15", status: "kommande", exactScore: true,
    options: [{ id: "1", label: "Skellefteå", odds: 1.95 }, { id: "X", label: "Oavgjort", odds: 4.3 }, { id: "2", label: "Luleå", odds: 3.1 }] },
  // Avslutade
  { id: "r1", sport: "fotboll", league: "Allsvenskan", title: "Hammarby – Djurgården", home: "Hammarby", away: "Djurgården", when: "Igår", status: "avslutad", exactScore: true,
    options: [{ id: "1", label: "Hammarby", odds: 2.3 }, { id: "X", label: "Oavgjort", odds: 3.3 }, { id: "2", label: "Djurgården", odds: 3.0 }], result: { winner: "1", home: 2, away: 1 } },
  { id: "r2", sport: "hockey", league: "SHL", title: "Växjö – Rögle", home: "Växjö", away: "Rögle", when: "Igår", status: "avslutad", exactScore: true,
    options: [{ id: "1", label: "Växjö", odds: 1.9 }, { id: "X", label: "Oavgjort", odds: 4.0 }, { id: "2", label: "Rögle", odds: 3.2 }], result: { winner: "2", home: 1, away: 3 } },
  { id: "r3", sport: "basket", league: "NBA", title: "Celtics – Lakers", home: "Celtics", away: "Lakers", when: "Mån", status: "avslutad", exactScore: true,
    options: [{ id: "1", label: "Celtics", odds: 1.6 }, { id: "2", label: "Lakers", odds: 2.4 }], result: { winner: "1", home: 112, away: 104 } },
  { id: "r4", sport: "motorsport", league: "Formel 1", title: "Qatars Grand Prix", when: "Sön", status: "avslutad", exactScore: false,
    options: [{ id: "ver", label: "M. Verstappen", odds: 2.0 }, { id: "nor", label: "L. Norris", odds: 3.2 }], result: { winner: "ver" } },
];

export type Player = { id: string; name: string; initials: string; points: number; streak: number };

export const PLAYERS: Player[] = [
  { id: "p1", name: "Erik Lindqvist", initials: "EL", points: 14820, streak: 6 },
  { id: "p2", name: "Sara Holm", initials: "SH", points: 13450, streak: 3 },
  { id: "p3", name: "Johan Berg", initials: "JB", points: 12210, streak: 2 },
  { id: "p4", name: "Amira Nilsson", initials: "AN", points: 11380, streak: 4 },
  { id: "p5", name: "Oskar Ek", initials: "OE", points: 10120, streak: 0 },
  { id: "p6", name: "Linnea Ström", initials: "LS", points: 9640, streak: 1 },
  { id: "p7", name: "Ali Hassan", initials: "AH", points: 8790, streak: 0 },
];

export type League = { id: string; name: string; code: string; memberIds: string[]; mine: boolean };

export const LEAGUES: League[] = [
  { id: "l1", name: "Kontoret Tippar", code: "KONT24", memberIds: ["p1", "p3", "p5", "p6"], mine: true },
  { id: "l2", name: "Gänget från Göteborg", code: "GBG777", memberIds: ["p2", "p4", "p7"], mine: false },
];
