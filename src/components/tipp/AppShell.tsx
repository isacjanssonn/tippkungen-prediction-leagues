import { Link } from "@tanstack/react-router";
import { Home, Trophy, Target, User, Coins } from "lucide-react";
import type { ReactNode } from "react";
import { Crown } from "./Crown";
import { fmt, useTipp } from "@/lib/tipp-store";

const NAV = [
  { to: "/", label: "Hem", icon: Home },
  { to: "/ligor", label: "Ligor", icon: Trophy },
  { to: "/tips", label: "Tips", icon: Target },
  { to: "/profil", label: "Profil", icon: User },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { balance } = useTipp();
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-background">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-background/85 px-4 py-3 backdrop-blur-md">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gold-gradient text-primary-foreground shadow-gold">
            <Crown className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-bold uppercase tracking-wide">Tipp<span className="text-gold">kungen</span></span>
        </Link>
        <div className="flex items-center gap-1.5 rounded-full border border-gold/30 bg-card px-3 py-1.5 text-sm font-semibold">
          <Coins className="h-4 w-4 text-gold" />
          <span data-testid="balance">{fmt(balance)}</span>
        </div>
      </header>
      <main className="flex-1 px-4 pb-28 pt-4">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
        <ul className="grid grid-cols-4">
          {NAV.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <Link to={to} activeOptions={{ exact: true }}
                className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-muted-foreground transition-colors data-[status=active]:text-gold">
                <Icon className="h-5 w-5" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
