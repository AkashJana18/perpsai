"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WalletIcon } from "@/components/ui/icons";

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-line bg-page-bg/90 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-2.5">
        <span className="grid size-6 place-items-center rounded-md bg-gradient-to-br from-accent to-accent-2 font-mono text-xs font-bold text-accent-ink lg:hidden">
          P
        </span>
        <span className="font-mono text-xs uppercase tracking-widest text-white/40">
          PerpsAI Terminal
        </span>
      </div>
      <div className="flex items-center gap-3">
        <Badge tone="accent" className="hidden sm:inline-flex">
          devnet
        </Badge>
        <Button variant="secondary" size="sm">
          <WalletIcon className="size-3.5" />
          Connect wallet
        </Button>
      </div>
    </header>
  );
}
