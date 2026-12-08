import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";

const venues = [
  {
    name: "Phoenix perps",
    detail: "SOL, BTC, ETH perpetuals on the on-chain order book",
    action: "live data and paper",
    tone: "accent" as const,
    href: "https://phoenix.trade",
  },
  {
    name: "PREDICT pm-AMM",
    detail: "Open Paradigm pm-AMM on Solana",
    action: "create market from chat",
    tone: "up" as const,
    href: "https://predict-pm-amm.dev",
  },
  {
    name: "World ID",
    detail: "Verified-human badge for strategies",
    action: "coming",
    tone: "down" as const,
    href: "https://world.org",
  },
];

const metrics = [
  ["funding_rate_percent", "perp entry gate", "Phoenix funding series"],
  ["spread_bps", "liquidity quality gate", "Phoenix L2 order book"],
  ["depth_usd", "slippage floor gate", "Phoenix L2 order book"],
  ["volume_24h_usd", "liquidity floor gate", "CoinGecko market data"],
  ["implied_probability_percent", "bet and predict gate", "market price as probability"],
  ["price_usd", "price level gate", "CoinGecko market charts"],
];

export default function MarketsPage() {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        {venues.map((venue) => (
          <Card key={venue.name} className="h-full">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold tracking-tight">{venue.name}</h3>
              <Badge tone={venue.tone}>{venue.action}</Badge>
            </div>
            <p className="mt-2 text-sm text-white/60">{venue.detail}</p>
            <a
              href={venue.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block font-mono text-xs text-accent hover:underline"
            >
              open &rarr;
            </a>
          </Card>
        ))}
      </div>

      <Card padded={false} className="overflow-hidden">
        <div className="px-5 pt-5">
          <CardHeader title="Gate metrics" right={<Badge>v1</Badge>} />
        </div>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-line font-mono text-[10px] uppercase tracking-wider text-white/40">
                <th className="whitespace-nowrap px-5 py-2 font-medium">Metric</th>
                <th className="whitespace-nowrap px-5 py-2 font-medium">Used for</th>
                <th className="whitespace-nowrap px-5 py-2 font-medium">Source</th>
              </tr>
            </thead>
            <tbody>
              {metrics.map(([metric, use, source]) => (
                <tr
                  key={metric}
                  className="border-b border-line/50 font-mono text-xs last:border-0"
                >
                  <td className="whitespace-nowrap px-5 py-3 text-white/80">
                    {metric}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-white/60">
                    {use}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-white/50">
                    {source}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="border-t border-line px-5 py-3 font-mono text-[10px] text-white/30">
          Data by CoinGecko API. Phoenix market data where reachable, demo
          data otherwise, always labeled.
        </p>
      </Card>
    </div>
  );
}
