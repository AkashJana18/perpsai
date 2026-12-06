"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import type { TrendingResponse } from "@/types/market";

export function NewsPanel() {
  const [trending, setTrending] = useState<TrendingResponse | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/coingecko", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ op: "trending", args: {} }),
    })
      .then((res) =>
        res.ok ? (res.json() as Promise<TrendingResponse>) : null,
      )
      .then((data) => {
        if (!cancelled && data) setTrending(data);
      })
      .catch(() => {
        /* leave the panel empty on failure */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Card className="h-full">
      <CardHeader
        title="Trending"
        right={trending ? <Badge tone="up">live</Badge> : <Badge>sample</Badge>}
      />
      {trending ? (
        <div className="space-y-2">
          {trending.coins.slice(0, 6).map((coin) => (
            <div
              key={coin.item.id}
              className="flex items-center justify-between rounded-[10px] border border-line bg-card px-3 py-2"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="w-5 shrink-0 font-mono text-[10px] text-white/40">
                  #{coin.item.market_cap_rank}
                </span>
                <span className="truncate font-mono text-xs font-medium text-white/80">
                  {coin.item.name}
                </span>
                <span className="font-mono text-[10px] uppercase text-white/40">
                  {coin.item.symbol}
                </span>
              </div>
              <span className="ml-2 size-1.5 shrink-0 rounded-full bg-accent/70" />
            </div>
          ))}
        </div>
      ) : (
        <p className="font-mono text-xs text-white/40">
          loading trending markets...
        </p>
      )}
      <p className="mt-4 border-t border-line pt-3 font-mono text-[10px] leading-relaxed text-white/30">
        Data by CoinGecko API.
      </p>
    </Card>
  );
}
