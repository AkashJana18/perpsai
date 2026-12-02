import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { ChatPanel } from "@/components/terminal/chat-panel";
import {
  sampleDecisions,
  sampleHoldings,
  sampleMarkets,
  samplePortfolio,
} from "@/lib/sample-data";
import type { MarketKind } from "@/lib/sample-data";

const kindBadge: Record<MarketKind, { label: string; tone: "accent" | "up" | "down" }> = {
  perp: { label: "perp", tone: "accent" },
  bet: { label: "bet", tone: "up" },
  predict: { label: "predict", tone: "down" },
};

const actionTone = {
  ENTER: "up",
  EXIT: "down",
  WATCH: "accent",
  AVOID: "neutral",
} as const;

function MarketStrip() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
      {sampleMarkets.map((m) => {
        const badge = kindBadge[m.kind];
        const up = m.change24h >= 0;
        return (
          <div
            key={m.symbol}
            className="rounded-xl border border-line bg-panel p-4 shadow-panel transition-colors hover:border-line-strong"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-medium text-white/80">
                {m.symbol}
              </span>
              <Badge tone={badge.tone}>{badge.label}</Badge>
            </div>
            <div className="mt-3 font-mono text-xl font-semibold tabular-nums">
              {m.kind === "perp" && m.price >= 100
                ? m.price.toLocaleString()
                : m.price}
            </div>
            <div className="mt-1 flex items-center justify-between font-mono text-[11px] tabular-nums">
              <span className={up ? "text-up" : "text-down"}>
                {up ? "+" : ""}
                {m.change24h.toFixed(1)}%
              </span>
              <span className="text-white/40">{m.volume}</span>
            </div>
            <div className="mt-2 border-t border-line pt-2 font-mono text-[10px] text-white/40">
              {m.funding !== undefined
                ? `funding ${m.funding.toFixed(3)}%`
                : `implied ${m.implied}%`}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PortfolioPanel() {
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
        Data by CoinGecko API. Sample values for demo purposes.
      </p>
    </Card>
  );
}

function DecisionLog() {
  return (
    <Card padded={false}>
      <div className="flex items-center justify-between px-5 pt-5">
        <CardHeader title="Decision log" right={<Badge>sample</Badge>} />
      </div>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-150 text-left">
          <thead>
            <tr className="border-b border-line font-mono text-[10px] uppercase tracking-wider text-white/40">
              <th className="px-5 py-2 font-medium">Time</th>
              <th className="px-5 py-2 font-medium">Market</th>
              <th className="px-5 py-2 font-medium">Decision</th>
              <th className="px-5 py-2 font-medium">Size</th>
              <th className="px-5 py-2 font-medium">Trigger</th>
            </tr>
          </thead>
          <tbody>
            {sampleDecisions.map((row, i) => (
              <tr
                key={i}
                className="border-b border-line/50 font-mono text-xs tabular-nums last:border-0"
              >
                <td className="px-5 py-3 text-white/40">{row.time}</td>
                <td className="px-5 py-3 text-white/80">{row.market}</td>
                <td className="px-5 py-3">
                  <Badge tone={actionTone[row.action]}>{row.action}</Badge>
                </td>
                <td className="px-5 py-3 text-white/60">{row.size}</td>
                <td className="px-5 py-3 text-white/50">{row.gate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-line px-5 py-3 font-mono text-[10px] text-white/30">
        Every number links to its source call. Paper fills only.
      </p>
    </Card>
  );
}

export default function TerminalPage() {
  return (
    <div className="space-y-4">
      <MarketStrip />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChatPanel />
        </div>
        <PortfolioPanel />
      </div>
      <DecisionLog />
    </div>
  );
}
