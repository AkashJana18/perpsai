import { cn } from "@/lib/utils";

const steps = [
  {
    n: "01",
    title: "Scans every market",
    body: "Funding, depth, spread, and prediction odds refresh on every tick.",
  },
  {
    n: "02",
    title: "Checks every gate",
    body: "Your entry conditions run against live data before anything fires.",
  },
  {
    n: "03",
    title: "Trades when all pass",
    body: "The agent opens a paper position and writes the reason to the log.",
  },
];

const markets = [
  {
    name: "SOL-PERP",
    venue: "phoenix",
    gates: [true, true, true],
    status: "ENTER",
    tone: "border-accent/35 bg-accent/10 text-accent",
  },
  {
    name: "ETH-PERP",
    venue: "phoenix",
    gates: [true, true, false],
    status: "SKIP",
    tone: "border-white/10 bg-white/[0.03] text-white/35",
  },
  {
    name: "BTC-PERP",
    venue: "phoenix",
    gates: [true, false, true],
    status: "WATCH",
    tone: "border-cg-blue/30 bg-cg-blue/10 text-cg-blue",
  },
  {
    name: "SOL above $200",
    venue: "pm-amm",
    gates: [true, true, true],
    status: "QUALIFY",
    tone: "border-accent/35 bg-accent/10 text-accent",
  },
  {
    name: "SOL above $250",
    venue: "pm-amm",
    gates: [false, true, true],
    status: "SKIP",
    tone: "border-white/10 bg-white/[0.03] text-white/35",
  },
];

function Gate({ pass, label }: { pass: boolean; label: string }) {
  return (
    <span
      className={cn(
        "flex items-center gap-1.5 font-mono text-[9px]",
        pass ? "text-white/45" : "text-white/20",
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          pass ? "bg-accent" : "bg-white/15",
        )}
      />
      <span className="hidden sm:inline">{label}</span>
    </span>
  );
}

export function FirstTrade() {
  return (
    <section
      id="how"
      className="relative scroll-mt-16 border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-[radial-gradient(60%_70%_at_50%_100%,rgba(0,147,218,0.08),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
            <span className="size-1.5 animate-ember rounded-full bg-accent" />
            first trade
          </span>
          <h2 className="text-balance text-[30px] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[38px] md:text-[42px]">
            Watch it hunt for its first trade.
          </h2>
          <p className="max-w-xl text-pretty text-[15px] leading-[1.7] text-white/50 md:text-base">
            Every market is checked against your rules. Nothing fires until the
            data agrees with the plan.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-3 md:mt-14">
          {steps.map((step) => (
            <div
              key={step.n}
              className="group relative border-t border-white/[0.08] pt-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
                  {step.n}
                </span>
                <span className="size-1 rounded-full bg-white/15 transition-colors group-hover:bg-accent" />
              </div>
              <h3 className="mt-3 text-[15px] font-medium tracking-tight text-white/90">
                {step.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-white/45">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        <div className="relative mt-12 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c0c0e] shadow-panel md:mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 animate-scan bg-gradient-to-b from-transparent via-accent/[0.06] to-transparent"
          />
          <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
              <span className="size-1.5 animate-ember rounded-full bg-accent" />
              scanning 24 markets
            </div>
            <span className="font-mono text-[9px] text-white/25">
              last pass 12s ago
            </span>
          </div>
          <div className="divide-y divide-white/[0.05]">
            <div className="hidden grid-cols-[1.4fr_0.7fr_1fr_0.6fr] gap-3 px-4 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-white/20 sm:grid">
              <span>market</span>
              <span>venue</span>
              <span>gates</span>
              <span className="text-right">action</span>
            </div>
            {markets.map((market) => (
              <div
                key={market.name}
                className="grid grid-cols-[1.3fr_1fr_auto] items-center gap-3 px-4 py-2.5 sm:grid-cols-[1.4fr_0.7fr_1fr_0.6fr]"
              >
                <div className="min-w-0">
                  <div className="truncate font-mono text-[11px] text-white/75">
                    {market.name}
                  </div>
                  <div className="font-mono text-[8px] text-white/25 sm:hidden">
                    {market.venue}
                  </div>
                </div>
                <span className="hidden font-mono text-[9px] text-white/30 sm:inline">
                  {market.venue}
                </span>
                <div className="flex items-center gap-3">
                  <Gate pass={market.gates[0]} label="funding" />
                  <Gate pass={market.gates[1]} label="depth" />
                  <Gate pass={market.gates[2]} label="spread" />
                </div>
                <span
                  className={cn(
                    "justify-self-end rounded border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-widest sm:justify-self-end",
                    market.tone,
                  )}
                >
                  {market.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
