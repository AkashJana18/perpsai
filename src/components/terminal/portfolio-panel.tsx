"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { useWallet } from "@/components/auth/wallet-context";
import { sampleHoldings, samplePortfolio } from "@/lib/sample-data";
import type { PortfolioSummary, WalletBalance } from "@/types/market";

function formatUsd(value: string | null | undefined): string | null {
  if (value === null || value === undefined || value === "") return null;
  const number = Number(value);
  if (!Number.isFinite(number)) return null;
  return `$${number.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function pnlColor(value: number | null | undefined): string {
  if (value === null || value === undefined) return "text-white/40";
  return value >= 0 ? "text-up" : "text-down";
}

function HoldingRow({ balance }: { balance: WalletBalance }) {
  const symbol = balance.attributes.token.symbol || "?";
  const name = balance.attributes.token.name || "unknown";
  const value = formatUsd(balance.attributes.balance_usd) ?? "$0.00";
  return (
    <div className="flex items-center justify-between rounded-[10px] border border-line bg-card px-3 py-2">
      <div className="flex min-w-0 items-center gap-2.5">
        {balance.attributes.token.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={balance.attributes.token.image_url}
            alt={symbol}
            className="size-5 rounded-full"
          />
        ) : (
          <span className="grid size-5 place-items-center rounded-full bg-badge font-mono text-[9px] text-white/60">
            {symbol.slice(0, 2)}
          </span>
        )}
        <div className="min-w-0">
          <div className="truncate font-mono text-xs font-medium text-white/80">
            {symbol}
          </div>
          <div className="truncate text-[10px] text-white/40">{name}</div>
        </div>
      </div>
      <div className="text-right">
        <div className="font-mono text-xs tabular-nums">{value}</div>
        <div className="font-mono text-[10px] text-white/40">
          {Number(balance.attributes.balance).toLocaleString("en-US", {
            maximumFractionDigits: 4,
          })}
        </div>
      </div>
    </div>
  );
}

function LivePortfolio({ address }: { address: string }) {
  const [data, setData] = useState<PortfolioSummary | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/coingecko", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ op: "portfolio", args: { address } }),
    })
      .then((res) =>
        res.ok ? (res.json() as Promise<PortfolioSummary>) : null,
      )
      .then((result) => {
        if (cancelled) return;
        if (result) setData(result);
        else setFailed(true);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [address]);

  if (failed) {
    return (
      <Card className="h-full">
        <CardHeader title="Portfolio" right={<Badge tone="down">live</Badge>} />
        <p className="text-sm text-white/60">
          Could not load onchain portfolio for this wallet yet.
        </p>
        <p className="mt-2 font-mono text-[10px] text-white/40">{address}</p>
      </Card>
    );
  }

  if (!data) {
    return (
      <Card className="h-full">
        <CardHeader title="Portfolio" right={<Badge tone="accent">live</Badge>} />
        <p className="font-mono text-xs text-white/40">
          loading onchain portfolio...
        </p>
      </Card>
    );
  }

  const totalUsd =
    formatUsd(data.pnl.total_value_usd) ??
    formatUsd(
      String(
        data.balances.reduce(
          (sum, balance) => sum + Number(balance.attributes.balance_usd ?? 0),
          0,
        ),
      ),
    ) ??
    "$0.00";

  return (
    <Card className="h-full">
      <CardHeader title="Portfolio" right={<Badge tone="up">live</Badge>} />
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-2xl font-semibold tabular-nums">
          {totalUsd}
        </span>
        <span
          className={`font-mono text-xs tabular-nums ${pnlColor(Number(data.pnl.pnl_24h_usd))}`}
        >
          {data.pnl.pnl_24h_usd
            ? `${Number(data.pnl.pnl_24h_usd) >= 0 ? "+" : ""}${Number(data.pnl.pnl_24h_usd).toFixed(2)} 24h`
            : "24h pnl n/a"}
        </span>
      </div>
      <div className="mt-4 space-y-2">
        {data.balances.slice(0, 6).map((balance) => (
          <HoldingRow
            key={balance.attributes.token.address}
            balance={balance}
          />
        ))}
        {data.balances.length === 0 && (
          <p className="text-xs text-white/40">No tokens found in this wallet.</p>
        )}
      </div>
      <p className="mt-4 border-t border-line pt-3 font-mono text-[10px] leading-relaxed text-white/30">
        Data by CoinGecko API. {address.slice(0, 6)}...
        {address.slice(-4)}
      </p>
    </Card>
  );
}

function SamplePortfolio() {
  return (
    <Card className="h-full">
      <CardHeader title="Portfolio" right={<Badge>sample</Badge>} />
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-2xl font-semibold tabular-nums">
          {samplePortfolio.total}
        </span>
        <span
          className={`font-mono text-xs tabular-nums ${
            samplePortfolio.change24h >= 0 ? "text-up" : "text-down"
          }`}
        >
          {samplePortfolio.change24h >= 0 ? "+" : ""}
          {samplePortfolio.change24h}%
        </span>
      </div>
      <div className="mt-4 space-y-2">
        {sampleHoldings.map((holding) => (
          <div
            key={holding.symbol}
            className="flex items-center justify-between rounded-[10px] border border-line bg-card px-3 py-2"
          >
            <div>
              <div className="font-mono text-xs font-medium text-white/80">
                {holding.symbol}
              </div>
              <div className="text-[10px] text-white/40">{holding.note}</div>
            </div>
            <div className="text-right">
              <div className="font-mono text-xs tabular-nums">
                {holding.value}
              </div>
              <div
                className={`font-mono text-[10px] tabular-nums ${
                  holding.change24h >= 0 ? "text-up" : "text-down"
                }`}
              >
                {holding.change24h >= 0 ? "+" : ""}
                {holding.change24h}%
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 border-t border-line pt-3 font-mono text-[10px] leading-relaxed text-white/30">
        Connect your wallet for live onchain data. Data by CoinGecko API.
      </p>
    </Card>
  );
}

export function PortfolioPanel() {
  const { address } = useWallet();
  return address ? (
    <LivePortfolio key={address} address={address} />
  ) : (
    <SamplePortfolio />
  );
}
