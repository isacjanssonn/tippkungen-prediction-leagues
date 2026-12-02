import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Copy, Plus, Users } from "lucide-react";
import { toast } from "sonner";
import { PLAYERS } from "@/lib/demo-data";
import { useTipp } from "@/lib/tipp-store";
import { Leaderboard, type Row } from "@/components/tipp/Leaderboard";

export const Route = createFileRoute("/ligor")({
  head: () => ({
    meta: [
      { title: "Ligor – Tippkungen" },
      { name: "description", content: "Privata ligor, topplistor och Sverigerankingen." },
      { property: "og:title", content: "Ligor – Tippkungen" },
      { property: "og:description", content: "Skapa privata ligor och bjud in vänner." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Ligor,
});

function Ligor() {
  const { leagues, name, balance, createLeague, joinLeague } = useTipp();
  const mine = leagues.filter((l) => l.mine);
  const [sel, setSel] = useState<string>("sverige");
  const [newName, setNewName] = useState("");
  const [code, setCode] = useState("");
  const me: Row = { id: "me", name, initials: name.split(" ").map((w) => w[0]).join("").slice(0, 2), points: balance, me: true };
  const league = mine.find((l) => l.id === sel);
  const rows: Row[] = league ? [me, ...PLAYERS.filter((p) => league.memberIds.includes(p.id))] : [me, ...PLAYERS];

  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl font-bold">Ligor</h1>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4">
        <button onClick={() => setSel("sverige")} className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium ${sel === "sverige" ? "border-gold bg-gold text-primary-foreground" : "border-border bg-card"}`}>🇸🇪 Sverige</button>
        {mine.map((l) => (
          <button key={l.id} onClick={() => setSel(l.id)} className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium ${sel === l.id ? "border-gold bg-gold text-primary-foreground" : "border-border bg-card"}`}>{l.name}</button>
        ))}
      </div>

      {league && (
        <div className="flex items-center justify-between rounded-2xl border border-gold/30 bg-card p-4">
          <div><p className="text-xs text-muted-foreground">Inbjudningskod</p><p className="font-display text-2xl font-bold tracking-widest text-gold">{league.code}</p></div>
          <button onClick={() => { void navigator.clipboard?.writeText(league.code); toast.success("Koden kopierad – skicka till dina vänner!"); }}
            className="flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-2 text-sm font-semibold"><Copy className="h-4 w-4" /> Bjud in</button>
        </div>
      )}

      <section>
        <h2 className="mb-2 text-sm font-semibold text-muted-foreground">{league ? `Topplista · ${league.name}` : "Sverigerankingen"}</h2>
        <Leaderboard rows={rows} />
      </section>

      <section className="space-y-3 rounded-2xl border border-border bg-card p-4">
        <h2 className="flex items-center gap-2 font-semibold"><Plus className="h-4 w-4 text-gold" /> Skapa liga</h2>
        <div className="flex gap-2">
          <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="T.ex. Fredagsgänget" aria-label="Liganamn"
            className="min-w-0 flex-1 rounded-lg border border-input bg-secondary px-3 py-2 text-sm outline-hidden focus:border-gold" />
          <button disabled={!newName.trim()} onClick={() => { const l = createLeague(newName.trim()); setNewName(""); setSel(l.id); toast.success(`Ligan "${l.name}" skapad!`); }}
            className="rounded-lg bg-gold-gradient px-4 text-sm font-bold text-primary-foreground disabled:opacity-40">Skapa</button>
        </div>
        <h2 className="flex items-center gap-2 pt-2 font-semibold"><Users className="h-4 w-4 text-gold" /> Gå med via kod</h2>
        <div className="flex gap-2">
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="T.ex. GBG777" aria-label="Inbjudningskod"
            className="min-w-0 flex-1 rounded-lg border border-input bg-secondary px-3 py-2 text-sm uppercase outline-hidden focus:border-gold" />
          <button disabled={!code.trim()} onClick={() => { if (joinLeague(code)) { toast.success("Du är med i ligan!"); setCode(""); } else toast.error("Ingen liga med den koden"); }}
            className="rounded-lg border border-gold px-4 text-sm font-bold text-gold disabled:opacity-40">Gå med</button>
        </div>
      </section>
    </div>
  );
}
