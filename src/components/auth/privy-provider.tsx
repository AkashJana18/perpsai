"use client";

import { PrivyProvider as BasePrivyProvider } from "@privy-io/react-auth";
import type { ReactNode } from "react";

export function PrivyAuthProvider({ children }: { children: ReactNode }) {
  const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? "";

  return (
    <BasePrivyProvider
      appId={appId}
      config={{
        loginMethods: ["email", "google", "wallet"],
        externalWallets: {
          solana: {
            chain: "solana:mainnet",
          },
        },
        embeddedWallets: {
          solana: {
            createOnLogin: "users-without-wallets",
          },
        },
        appearance: {
          theme: "dark",
          accentColor: "#8DC63F",
        },
      }}
    >
      {children}
    </BasePrivyProvider>
  );
}
