import { ChatPanel } from "@/components/terminal/chat-panel";
import { DecisionLog } from "@/components/terminal/decision-log";
import { MarketStrip } from "@/components/terminal/market-strip";
import { NewsPanel } from "@/components/terminal/news-panel";
import { PortfolioPanel } from "@/components/terminal/portfolio-panel";

export default function TerminalPage() {
  return (
    <div className="space-y-4">
      <MarketStrip />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChatPanel />
        </div>
        <div className="flex flex-col gap-4">
          <PortfolioPanel />
          <NewsPanel />
        </div>
      </div>
      <DecisionLog />
    </div>
  );
}
