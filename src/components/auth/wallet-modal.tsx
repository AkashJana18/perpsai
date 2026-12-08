"use client";

import { useEffect, useMemo } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import type { Wallet } from "@solana/wallet-adapter-react";

interface WalletModalProps {
  open: boolean;
  onClose: () => void;
}

function WalletRow({
  wallet,
  onSelect,
  connecting,
}: {
  wallet: Wallet;
  onSelect: (wallet: Wallet) => void;
  connecting: boolean;
}) {
  const installed = wallet.readyState === "Installed";
  const loadable = wallet.readyState === "Loadable";
  const canUse = installed || loadable;

  const content = (
    <button
      type="button"
      onClick={() => onSelect(wallet)}
      disabled={!canUse && !wallet.adapter.url}
      className="flex w-full items-center gap-3 rounded-[10px] border border-line bg-card px-3 py-2.5 text-left transition-colors hover:border-accent/30 hover:bg-button"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={wallet.adapter.icon}
        alt=""
        className="size-7 shrink-0 rounded-full"
      />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-white/90">
          {wallet.adapter.name}
        </span>
        <span className="block font-mono text-[10px] uppercase tracking-wider text-white/40">
          {connecting
            ? "connecting"
            : installed
              ? "detected"
              : loadable
                ? "tap to connect"
                : "install"}
        </span>
      </span>
      {connecting && (
        <span className="size-1.5 shrink-0 animate-ember rounded-full bg-accent shadow-[0_0_10px_2px_rgba(217,164,65,0.45)]" />
      )}
    </button>
  );

  if (!canUse && wallet.adapter.url) {
    return (
      <a href={wallet.adapter.url} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return content;
}

export function WalletModal({ open, onClose }: WalletModalProps) {
  const { wallets, select, connecting, connected } = useWallet();

  const groups = useMemo(() => {
    const installed = wallets.filter(
      (wallet) =>
        wallet.readyState === "Installed" || wallet.readyState === "Loadable",
    );
    const install = wallets.filter((wallet) => !installed.includes(wallet));
    return { installed, install };
  }, [wallets]);

  useEffect(() => {
    if (open && connected) onClose();
  }, [open, connected, onClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Connect wallet"
    >
      <div
        className="w-full max-w-sm rounded-2xl border border-line bg-panel p-5 shadow-glow-soft"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold tracking-tight">
            Connect wallet
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-7 place-items-center rounded-[10px] border border-line text-white/50 transition-colors hover:text-white"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <p className="mt-1 font-mono text-[11px] leading-relaxed text-white/40">
          Non-custodial. Your keys stay in your wallet.
        </p>

        <div className="mt-4 space-y-4">
          {groups.installed.length > 0 && (
            <div className="space-y-1.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                Detected
              </div>
              {groups.installed.map((wallet) => (
                <WalletRow
                  key={wallet.adapter.name}
                  wallet={wallet}
                  connecting={connecting}
                  onSelect={(selected) => {
                    void select(selected.adapter.name);
                  }}
                />
              ))}
            </div>
          )}
          {groups.install.length > 0 && (
            <div className="space-y-1.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                Install
              </div>
              {groups.install.map((wallet) => (
                <WalletRow
                  key={wallet.adapter.name}
                  wallet={wallet}
                  connecting={false}
                  onSelect={(selected) => {
                    void select(selected.adapter.name);
                  }}
                />
              ))}
            </div>
          )}
        </div>

        <p className="mt-4 border-t border-line pt-3 font-mono text-[10px] leading-relaxed text-white/30">
          Only public data leaves your wallet. PerpsAI never requests
          signatures unless you start a live execution.
        </p>
      </div>
    </div>
  );
}
