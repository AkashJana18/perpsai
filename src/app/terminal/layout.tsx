import type { ReactNode } from "react";
import { Shell } from "@/components/shell/shell";
import { PrivyAuthProvider } from "@/components/auth/privy-provider";
import { WalletProvider } from "@/components/auth/wallet-context";

export default function TerminalLayout({ children }: { children: ReactNode }) {
  return (
    <PrivyAuthProvider>
      <WalletProvider>
        <Shell>{children}</Shell>
      </WalletProvider>
    </PrivyAuthProvider>
  );
}
