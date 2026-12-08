import type { ReactNode } from "react";
import { Shell } from "@/components/shell/shell";
import { WalletProvider } from "@/components/auth/wallet-context";

export default function TerminalLayout({ children }: { children: ReactNode }) {
  return (
    <WalletProvider>
      <Shell>{children}</Shell>
    </WalletProvider>
  );
}
