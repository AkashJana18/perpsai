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

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-line bg-page transition-all lg:flex ${
        collapsed ? "w-16" : "w-56"
      }`}
    >
      <div
        className={`flex h-16 items-center border-b border-line ${
          collapsed ? "justify-center px-0" : "gap-2.5 px-5"
        }`}
      >
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent-2 to-accent-deep font-display text-sm font-semibold text-accent-ink shadow-glow-soft">
          P
        </span>
        {!collapsed && (
          <>
            <span className="font-display text-lg font-semibold tracking-tight">
              PerpsAI
            </span>
            <span className="ml-auto rounded-[6px] border border-line bg-badge px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white/40">
              beta
            </span>
          </>
        )}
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
              title={collapsed ? item.label : undefined}
              className={`flex items-center gap-3 rounded-[10px] px-3 py-2 text-sm transition-colors ${
                collapsed ? "justify-center px-0" : ""
              } ${
                active
                  ? "bg-white/5 font-medium text-white"
                  : "text-white/50 hover:bg-white/5 hover:text-white"
              }`}
            >
              <item.icon className="size-4 shrink-0" />
              {!collapsed && item.label}
              {!collapsed && active && (
                <span className="ml-auto size-1.5 animate-ember rounded-full bg-accent shadow-[0_0_10px_2px_rgba(217,164,65,0.45)]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-line p-4">
        {!collapsed && (
          <div className="rounded-xl border border-line bg-panel p-3.5 shadow-panel">
            <div className="flex items-center gap-2 font-mono text-[11px] text-white/60">
              <span className="size-1.5 animate-ember rounded-full bg-accent" />
              Paper mode active
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-white/40">
              Live execution is devnet only. No real funds, ever, during the
              hackathon.
            </p>
          </div>
        )}
        {!collapsed && (
          <p className="mt-3 px-1 font-mono text-[10px] leading-relaxed text-white/30">
            Data by CoinGecko API
          </p>
        )}
        <button
          type="button"
          onClick={onToggle}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={`mt-3 flex w-full items-center rounded-[10px] border border-line bg-button py-1.5 text-white/50 transition-colors hover:text-white ${
            collapsed ? "justify-center" : "justify-between px-3"
          }`}
        >
          <span className="font-mono text-[10px] uppercase tracking-wider">
            {collapsed ? "" : "collapse"}
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`size-3.5 transition-transform ${collapsed ? "rotate-180" : ""}`}
          >
            <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
