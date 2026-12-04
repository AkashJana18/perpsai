import { Badge } from "@/components/ui/badge";
import { ChatPanel } from "@/components/terminal/chat-panel";
import { DecisionLog } from "@/components/terminal/decision-log";
import { PortfolioPanel } from "@/components/terminal/portfolio-panel";
import { sampleMarkets } from "@/lib/sample-data";
import type { MarketKind } from "@/lib/sample-data";

const kindBadge: Record<MarketKind, { label: string; tone: "accent" | "up" | "down" }> = {
  perp: { label: "perp", tone: "accent" },
  bet: { label: "bet", tone: "up" },
  predict: { label: "predict", tone: "down" },
};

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
