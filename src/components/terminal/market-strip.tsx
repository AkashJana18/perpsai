"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";

interface PerpCard {
  symbol: string;
  coinId: string;
}

interface LiveQuote {
  symbol: string;
  price: number;
  change24h: number;
  volume: string;
}

const PERP_COINS: PerpCard[] = [
  { symbol: "SOL-PERP", coinId: "solana" },
  { symbol: "BTC-PERP", coinId: "bitcoin" },
  { symbol: "ETH-PERP", coinId: "ethereum" },
];

function formatVolume(value: number | null): string {
  if (value === null) return "n/a";
  if (value >= 1e9) return `$${(value / 1e9).toFixed(1)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(0)}M`;
  return `$${Math.round(value).toLocaleString()}`;
}

function LiveCard({ quote }: { quote: LiveQuote }) {
  const up = quote.change24h >= 0;
  return (
    <div className="rounded-xl border border-line bg-panel p-4 shadow-panel transition-all hover:border-accent/25 hover:shadow-glow-soft">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-medium text-white/80">
          {quote.symbol}
        </span>
        <Badge tone="accent">live</Badge>
      </div>
      <div className="mt-3 font-mono text-xl font-semibold tabular-nums">
        {quote.price >= 100
          ? quote.price.toLocaleString()
          : quote.price.toFixed(2)}
      </div>
      <div className="mt-1 flex items-center justify-between font-mono text-[11px] tabular-nums">
        <span className={up ? "text-up" : "text-down"}>
          {up ? "+" : ""}
          {quote.change24h.toFixed(1)}%
        </span>
        <span className="text-white/40">{quote.volume}</span>
      </div>
      <div className="mt-2 border-t border-line pt-2 font-mono text-[10px] text-white/40">
        CoinGecko market data
      </div>
    </div>
  );
}

function SampleCard({
  symbol,
  badge,
  price,
  change,
  volume,
  footer,
}: {
  symbol: string;
  badge: string;
  price: string;
  change: string;
  volume: string;
  footer: string;
}) {
  const up = !change.startsWith("-");
  return (
    <div className="rounded-xl border border-line bg-panel p-4 shadow-panel">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-medium text-white/80">
          {symbol}
        </span>
        <Badge>{badge}</Badge>
      </div>
      <div className="mt-3 font-mono text-xl font-semibold tabular-nums">
        {price}
      </div>
      <div className="mt-1 flex items-center justify-between font-mono text-[11px] tabular-nums">
        <span className={up ? "text-up" : "text-down"}>{change}</span>
        <span className="text-white/40">{volume}</span>
      </div>
      <div className="mt-2 border-t border-line pt-2 font-mono text-[10px] text-white/40">
        {footer}
      </div>
    </div>
  );
}

export function MarketStrip() {
  const [quotes, setQuotes] = useState<LiveQuote[]>([]);

  useEffect(() => {
    let cancelled = false;

    Promise.allSettled(
      PERP_COINS.map(async (coin) => {
        const res = await fetch("/api/coingecko", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            op: "market-chart",
            args: { coinId: coin.coinId, days: 1 },
          }),
        });
        if (!res.ok) throw new Error(`chart ${res.status}`);
        const data = (await res.json()) as {
          prices: Array<[number, number]>;
          total_volumes: Array<[number, number]>;
        };
        const prices = data.prices ?? [];
        const volumes = data.total_volumes ?? [];
        if (prices.length < 2) throw new Error("empty chart");
        const first = prices[0][1];
        const last = prices[prices.length - 1][1];
        const lastVolume = volumes.length > 0 ? volumes[volumes.length - 1][1] : null;
        return {
          symbol: coin.symbol,
          price: last,
          change24h: (last / first - 1) * 100,
          volume: formatVolume(lastVolume),
        } satisfies LiveQuote;
      }),
    )
      .then((results) => {
        if (cancelled) return;
        setQuotes(
          results.flatMap((result) =>
            result.status === "fulfilled" ? [result.value] : [],
          ),
        );
      })
      .catch(() => {
        /* keep sample cards if live fails */
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {PERP_COINS.map((coin) => {
          const quote = quotes.find((item) => item.symbol === coin.symbol);
          return quote ? (
            <LiveCard key={coin.symbol} quote={quote} />
          ) : (
            <div
              key={coin.symbol}
              className="rounded-xl border border-line bg-panel p-4 font-mono text-xs text-white/40 shadow-panel"
            >
              {coin.symbol} loading...
            </div>
          );
        })}
        <SampleCard
          symbol="BET BTC 200K"
          badge="bet"
          price="0.113"
          change="-4.6%"
          volume="$3.1M"
          footer="implied 11.3%, sample"
        />
        <SampleCard
          symbol="PREDICT YES"
          badge="predict"
          price="0.61"
          change="+8.2%"
          volume="$180K"
          footer="implied 61%, sample"
        />
      </div>
      <p className="mt-2 font-mono text-[10px] text-white/30">
        Data by CoinGecko API. Bet and predict rows are sample values until
        venue reads land.
      </p>
    </div>
  );
}
