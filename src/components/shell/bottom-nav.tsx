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
  { label: "Log", href: "/terminal/log", icon: LogIcon },
  { label: "Markets", href: "/terminal/markets", icon: MarketsIcon },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-page pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="grid h-14 grid-cols-4">
        {items.map((item) => {
          const active =
            item.href === "/terminal"
              ? pathname === "/terminal"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors ${
                active ? "text-accent" : "text-white/40"
              }`}
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
