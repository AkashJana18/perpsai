"use client";

import { createContext, useContext, useMemo } from "react";
import { usePrivy } from "@privy-io/react-auth";
import type { ReactNode } from "react";

interface WalletState {
  ready: boolean;
  authenticated: boolean;
  address: string | null;
  login: () => void;
  logout: () => Promise<void>;
}

const WalletContext = createContext<WalletState | null>(null);

export function useWallet(): WalletState {
  const ctx = useContext(WalletContext);
  if (!ctx) {
    throw new Error("useWallet must be used inside WalletProvider");
  }
  return ctx;
}

export function WalletProvider({ children }: { children: ReactNode }) {
  const { ready, authenticated, user, login, logout } = usePrivy();

  const address = useMemo(() => {
    const account = user?.linkedAccounts?.find(
      (linked) =>
        linked.type === "wallet" && linked.chainType === "solana",
    );
    return account && account.type === "wallet" ? account.address : null;
  }, [user]);

  const value = useMemo(
    () => ({ ready, authenticated, address, login, logout }),
    [ready, authenticated, address, login, logout],
  );

  return (
    <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
  );
}
