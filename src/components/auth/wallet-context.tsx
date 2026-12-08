"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { ConnectionProvider, WalletProvider as BaseWalletProvider, useWallet as useAdapterWallet } from "@solana/wallet-adapter-react";
import { useStandardWalletAdapters } from "@solana/wallet-standard-wallet-adapter-react";
import { PhantomWalletAdapter, SolflareWalletAdapter } from "@solana/wallet-adapter-wallets";
import { WalletModal } from "@/components/auth/wallet-modal";

const RPC_URL =
  process.env.NEXT_PUBLIC_SOLANA_RPC_URL ??
  "https://api.mainnet-beta.solana.com";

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

function InnerWalletProvider({ children }: { children: ReactNode }) {
  const { connected, connecting, publicKey, disconnect } = useAdapterWallet();
  const [modalOpen, setModalOpen] = useState(false);

  const value = useMemo<WalletState>(
    () => ({
      ready: !connecting,
      authenticated: connected,
      address: publicKey ? publicKey.toBase58() : null,
      login: () => setModalOpen(true),
      logout: async () => {
        await disconnect();
      },
    }),
    [connected, connecting, publicKey, disconnect],
  );

  return (
    <WalletContext.Provider value={value}>
      {children}
      <WalletModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </WalletContext.Provider>
  );
}

export function WalletProvider({ children }: { children: ReactNode }) {
  const adapters = useStandardWalletAdapters(
    useMemo(
      () => [new SolflareWalletAdapter(), new PhantomWalletAdapter()],
      [],
    ),
  );

  return (
    <ConnectionProvider endpoint={RPC_URL}>
      <BaseWalletProvider
        wallets={adapters}
        autoConnect
        onError={(error) => console.error("wallet adapter error", error)}
      >
        <InnerWalletProvider>{children}</InnerWalletProvider>
      </BaseWalletProvider>
    </ConnectionProvider>
  );
}
