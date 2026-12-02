import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";

const venues = [
  {
    name: "Drift perps",
    detail: "SOL-PERP, BTC-PERP, ETH-PERP",
    action: "paper and devnet live",
    tone: "accent" as const,
    href: "https://drift.trade",
  },
  {
    name: "Drift BET",
    detail: "Prediction markets on Drift v2",
    action: "paper mode",
    tone: "up" as const,
    href: "https://app.drift.trade/bet",
  },
  {
    name: "PREDICT pm-AMM",
    detail: "Open Paradigm pm-AMM on Solana",
    action: "coming: create market from chat",
    tone: "down" as const,
    href: "https://predict-pm-amm.dev",
  },
];

const metrics = [
  ["funding_rate_percent", "perp entry gate", "live from venue feeds"],
  ["volume_24h_usd", "liquidity floor", "CoinGecko market data"],
  ["implied_probability_percent", "bet and predict gate", "market price as probability"],
  ["price_usd", "price level gate", "CoinGecko onchain and market charts"],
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
              open venue &rarr;
            </a>
          </Card>
        ))}
      </div>

      <Card padded={false}>
        <div className="px-5 pt-5">
          <CardHeader title="Gate metrics" right={<Badge>v1</Badge>} />
        </div>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-120 text-left">
            <thead>
              <tr className="border-b border-line font-mono text-[10px] uppercase tracking-wider text-white/40">
                <th className="px-5 py-2 font-medium">Metric</th>
                <th className="px-5 py-2 font-medium">Used for</th>
                <th className="px-5 py-2 font-medium">Source</th>
              </tr>
            </thead>
            <tbody>
              {metrics.map(([metric, use, source]) => (
                <tr
                  key={metric}
                  className="border-b border-line/50 font-mono text-xs last:border-0"
                >
                  <td className="px-5 py-3 text-white/80">{metric}</td>
                  <td className="px-5 py-3 text-white/60">{use}</td>
                  <td className="px-5 py-3 text-white/50">{source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="border-t border-line px-5 py-3 font-mono text-[10px] text-white/30">
          Data by CoinGecko API. Venue data where reachable, demo data
          otherwise, always labeled.
        </p>
      </Card>
    </div>
  );
}
