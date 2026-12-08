"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WalletIcon } from "@/components/ui/icons";
import { useWallet } from "@/components/auth/wallet-context";

function shortAddress(address: string): string {
  return `${address.slice(0, 4)}...${address.slice(-4)}`;
}

export function Header() {
  const { ready, authenticated, address, login, logout } = useWallet();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-line bg-page-bg/90 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-2.5">
        <span className="grid size-6 place-items-center rounded-full bg-gradient-to-br from-accent-2 to-accent-deep font-display text-xs font-semibold text-accent-ink shadow-glow-soft lg:hidden">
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
        {authenticated && address ? (
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-line bg-badge px-2.5 py-1 font-mono text-xs text-white/80">
              {shortAddress(address)}
            </span>
            <Button variant="ghost" size="sm" onClick={() => void logout()}>
              Log out
            </Button>
          </div>
        ) : (
          <Button
            variant="secondary"
            size="sm"
            onClick={login}
            disabled={!ready}
          >
            <WalletIcon className="size-3.5" />
            {ready ? "Connect wallet" : "Loading..."}
          </Button>
        )}
      </div>
    </header>
  );
}
