"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AgentIcon,
  LogIcon,
  MarketsIcon,
  TerminalIcon,
} from "@/components/ui/icons";

const items = [
  { label: "Terminal", href: "/terminal", icon: TerminalIcon },
  { label: "Strategies", href: "/terminal/strategies", icon: AgentIcon },
  { label: "Decision log", href: "/terminal/log", icon: LogIcon },
  { label: "Markets", href: "/terminal/markets", icon: MarketsIcon },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-56 flex-col border-r border-line bg-page lg:flex">
      <div className="flex h-16 items-center gap-2.5 border-b border-line px-5">
        <span className="grid size-7 place-items-center rounded-full bg-gradient-to-br from-accent-2 to-accent-deep font-display text-sm font-semibold text-accent-ink shadow-glow-soft">
          P
        </span>
        <span className="font-display text-lg font-semibold tracking-tight">
          PerpsAI
        </span>
        <span className="ml-auto rounded-full border border-line bg-badge px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white/40">
          beta
        </span>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {items.map((item) => {
          const active =
            item.href === "/terminal"
              ? pathname === "/terminal"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-[10px] px-3 py-2 text-sm transition-colors ${
                active
                  ? "bg-white/5 font-medium text-white"
                  : "text-white/50 hover:bg-white/5 hover:text-white"
              }`}
            >
              <item.icon className="size-4" />
              {item.label}
              {active && (
                <span className="ml-auto size-1.5 animate-ember rounded-full bg-accent shadow-[0_0_10px_2px_rgba(217,164,65,0.45)]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-line p-4">
        <div className="rounded-xl border border-line bg-panel p-3.5 shadow-panel">
          <div className="flex items-center gap-2 font-mono text-[11px] text-white/60">
            <span className="size-1.5 rounded-full bg-accent" />
            Paper mode active
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-white/40">
            Live execution is devnet only. No real funds, ever, during the
            hackathon.
          </p>
        </div>
        <p className="mt-3 px-1 font-mono text-[10px] leading-relaxed text-white/30">
          Data by CoinGecko API
        </p>
      </div>
    </aside>
  );
}
