import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

function Panel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0e0e10] p-5 transition-colors duration-300 hover:border-white/15",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
      {children}
    </div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
      {children}
    </div>
  );
}

const agents = [
  {
    name: "Funding Harvester",
    market: "SOL-PERP",
    status: "running",
    metric: "+2.4%",
    tone: "text-up",
  },
  {
    name: "Odds Divergence",
    market: "SOL above $200",
    status: "paper",
    metric: "11 trades",
    tone: "text-white/60",
  },
  {
    name: "Vol Breakout",
    market: "BTC-PERP",
    status: "paused",
    metric: "-0.6%",
    tone: "text-down",
  },
];

export function AgentBento() {
  return (
    <div className="grid gap-3 lg:grid-cols-12">
      {/* agent conversation */}
      <Panel className="lg:col-span-7">
        <div className="flex items-center justify-between">
          <Eyebrow>the agent</Eyebrow>
          <span className="rounded border border-accent/25 bg-accent/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-widest text-accent">
            responds in english
          </span>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex justify-end">
            <p className="max-w-[86%] rounded-xl rounded-br-sm bg-gradient-to-br from-accent-2 via-accent to-accent-deep px-3.5 py-2.5 text-[12px] leading-relaxed text-accent-ink shadow-glow-soft">
              Create a bot for the SOL above $200 market. Buy YES only if
              pm-AMM odds are at least 4 points below my fair value.
            </p>
          </div>
          <div className="flex justify-start">
            <p className="max-w-[90%] rounded-xl rounded-bl-sm bg-white/[0.055] px-3.5 py-2.5 text-[12px] leading-relaxed text-white/70">
              Understood. I will compare pm-AMM odds with the CoinGecko
              spot-implied probability on every tick and enter only when the
              gap is at least 0.04.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {["pm-AMM", "CoinGecko", "Phoenix", "paper"].map((chip) => (
            <span
              key={chip}
              className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[9px] text-white/45"
            >
              {chip}
            </span>
          ))}
          <span className="ml-auto font-mono text-[9px] text-white/25">
            no coding
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-lg border border-white/[0.07] bg-black/30 px-3 py-2">
          <span className="font-mono text-[10px] text-white/30">
            describe the next rule...
          </span>
          <span className="ml-auto rounded bg-white px-2 py-1 font-mono text-[9px] font-semibold text-black">
            Send
          </span>
        </div>
      </Panel>

      {/* agent roster */}
      <Panel className="lg:col-span-5">
        <div className="flex items-center justify-between">
          <Eyebrow>agents</Eyebrow>
          <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-widest text-white/40">
            spawn
          </span>
        </div>
        <div className="mt-4 space-y-2">
          {agents.map((agent) => (
            <div
              key={agent.name}
              className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5"
            >
              <span
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-full border font-mono text-[10px]",
                  agent.status === "running"
                    ? "border-accent/40 bg-accent/10 text-accent"
                    : agent.status === "paused"
                      ? "border-white/10 bg-white/[0.03] text-white/35"
                      : "border-cg-blue/30 bg-cg-blue/10 text-cg-blue",
                )}
              >
                {agent.name.slice(0, 1)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[12px] font-medium text-white/85">
                  {agent.name}
                </div>
                <div className="truncate font-mono text-[9px] text-white/35">
                  {agent.market}
                </div>
              </div>
              <div className="text-right">
                <div className={cn("font-mono text-[10px] tabular-nums", agent.tone)}>
                  {agent.metric}
                </div>
                <div className="font-mono text-[8px] uppercase tracking-widest text-white/25">
                  {agent.status}
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 font-mono text-[9px] leading-relaxed text-white/30">
          Each agent keeps its own gates, capital, and decision history.
        </p>
      </Panel>

      {/* sources */}
      <Panel className="lg:col-span-4">
        <Eyebrow>provenance</Eyebrow>
        <h3 className="mt-2 text-[15px] font-medium tracking-tight text-white/90">
          Every number has a source
        </h3>
        <div className="mt-3.5 space-y-2">
          {[
            ["Funding", "0.0071%", "Phoenix", "text-accent"],
            ["Spot", "$198.42", "CoinGecko", "text-cg-blue"],
            ["YES odds", "62¢", "pm-AMM", "text-white/60"],
          ].map(([label, value, source, tone]) => (
            <div
              key={label}
              className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2"
            >
              <span className="font-mono text-[9px] uppercase tracking-wider text-white/35">
                {label}
              </span>
              <span className="flex items-center gap-2 font-mono text-[10px]">
                <span className="tabular-nums text-white/80">{value}</span>
                <span className={tone}>{source}</span>
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 font-mono text-[9px] leading-relaxed text-white/30">
          Click any value in the terminal to open the call that produced it.
        </p>
      </Panel>

      {/* gates */}
      <Panel className="lg:col-span-4">
        <Eyebrow>risk</Eyebrow>
        <h3 className="mt-2 text-[15px] font-medium tracking-tight text-white/90">
          No trade without a gate
        </h3>
        <div className="mt-3.5 space-y-2.5">
          {[
            ["Funding below", "0.0100%", "0.0071%"],
            ["24h volume above", "$100M", "$184M"],
            ["Spread below", "2.0 bps", "1.4 bps"],
          ].map(([label, limit, actual]) => (
            <div key={label}>
              <div className="flex items-center justify-between font-mono text-[9px]">
                <span className="text-white/40">{label}</span>
                <span className="text-accent">{actual}</span>
              </div>
              <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-accent-deep via-accent to-accent-2" />
              </div>
              <div className="mt-0.5 text-right font-mono text-[8px] text-white/20">
                limit {limit}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5 font-mono text-[9px]">
          <span className="text-white/30">max position</span>
          <span className="text-white/70">$500 · 2 concurrent</span>
        </div>
      </Panel>

      {/* odds divergence */}
      <Panel className="lg:col-span-4">
        <Eyebrow>prediction edge</Eyebrow>
        <h3 className="mt-2 text-[15px] font-medium tracking-tight text-white/90">
          Where the odds disagree
        </h3>
        <div className="mt-3.5 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
          <div className="flex items-center justify-between font-mono text-[9px] text-white/40">
            <span>SOL above $200</span>
            <span className="text-cg-blue">Dec 31</span>
          </div>
          <div className="mt-2 flex items-end justify-between">
            <div>
              <div className="font-mono text-2xl font-semibold tabular-nums leading-none text-accent">
                62<span className="text-sm">¢</span>
              </div>
              <div className="mt-1 font-mono text-[8px] uppercase tracking-widest text-white/30">
                pm-amm yes
              </div>
            </div>
            <div className="text-right">
              <div className="font-mono text-lg font-semibold tabular-nums leading-none text-white/70">
                66<span className="text-xs">¢</span>
              </div>
              <div className="mt-1 font-mono text-[8px] uppercase tracking-widest text-white/30">
                fair value
              </div>
            </div>
          </div>
          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-accent-deep to-accent" />
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between font-mono text-[9px]">
          <span className="text-white/30">signal</span>
          <span className="text-up">+4.0 pts under fair</span>
        </div>
      </Panel>
    </div>
  );
}
