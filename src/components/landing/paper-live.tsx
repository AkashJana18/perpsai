import Link from "next/link";

const steps = [
  {
    n: "01",
    title: "Prove it on paper",
    body: "Simulated fills against live Phoenix funding, order book depth, and CoinGecko prices.",
  },
  {
    n: "02",
    title: "Go live on purpose",
    body: "One confirmation clones the agent, gates and all. Nothing changes silently.",
  },
  {
    n: "03",
    title: "It only trades what you fund",
    body: "Non-custodial by design. Your wallet, your position cap, no withdrawals.",
  },
];

function EquityCurve() {
  return (
    <svg viewBox="0 0 300 84" fill="none" className="h-20 w-full">
      <defs>
        <linearGradient id="equity-fill" x1="0" y1="0" x2="0" y2="84">
          <stop stopColor="#8dc63f" stopOpacity="0.24" />
          <stop offset="1" stopColor="#8dc63f" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 70L20 66L40 68L60 58L80 60L100 50L120 54L140 44L160 46L180 36L200 40L220 30L240 34L260 22L280 26L300 16V84H0V70Z"
        fill="url(#equity-fill)"
      />
      <path
        d="M0 70L20 66L40 68L60 58L80 60L100 50L120 54L140 44L160 46L180 36L200 40L220 30L240 34L260 22L280 26L300 16"
        stroke="#8dc63f"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0 76L300 4"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1"
        strokeDasharray="2 4"
      />
    </svg>
  );
}

export function PaperLive() {
  return (
    <section className="relative border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
            <span className="size-1.5 rounded-full bg-cg-blue" />
            paper to live
          </span>
          <h2 className="text-balance text-[30px] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[38px] md:text-[42px]">
            Paper first. Live when you are ready.
          </h2>
          <p className="max-w-xl text-pretty text-[15px] leading-[1.7] text-white/50 md:text-base">
            Test with simulated capital, then promote the agent when you trust
            the record.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:mt-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
          <div className="order-2 space-y-0 lg:order-1">
            {steps.map((step) => (
              <div
                key={step.n}
                className="group flex gap-4 border-t border-white/[0.08] py-5 first:border-t-0 first:pt-0 last:pb-0"
              >
                <span className="pt-0.5 font-mono text-[10px] tracking-[0.2em] text-white/25 transition-colors group-hover:text-accent">
                  {step.n}
                </span>
                <div>
                  <h3 className="text-[15px] font-medium tracking-tight text-white/90">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-white/45">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e0e10] p-5 shadow-[0_40px_120px_-50px_rgba(0,0,0,0.9)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-accent/[0.08] blur-3xl"
              />
              <div className="relative flex items-center justify-between">
                <div className="inline-flex rounded-lg border border-white/10 bg-black/30 p-0.5">
                  <span className="rounded-md bg-white px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-widest text-black">
                    paper
                  </span>
                  <span className="px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-white/35">
                    live
                  </span>
                </div>
                <span className="flex items-center gap-1.5 font-mono text-[9px] text-white/35">
                  <span className="size-1.5 animate-ember rounded-full bg-accent" />
                  30d paper
                </span>
              </div>

              <div className="relative mt-5 flex items-end justify-between">
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
                    paper balance
                  </div>
                  <div className="mt-1 font-mono text-3xl font-semibold tabular-nums tracking-tight">
                    5,000.00
                    <span className="ml-1.5 text-xs font-normal text-white/35">
                      USDC
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm tabular-nums text-up">
                    +12.4%
                  </div>
                  <div className="font-mono text-[8px] uppercase tracking-widest text-white/25">
                    since start
                  </div>
                </div>
              </div>

              <div className="relative mt-2">
                <EquityCurve />
              </div>

              <div className="relative mt-2 grid grid-cols-3 gap-2">
                {[
                  ["trades", "38"],
                  ["win rate", "61%"],
                  ["max dd", "-3.1%"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2"
                  >
                    <div className="font-mono text-[8px] uppercase tracking-widest text-white/25">
                      {label}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] tabular-nums text-white/70">
                      {value}
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/terminal"
                className="relative mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-[13px] font-semibold text-black transition-colors hover:bg-white/90"
              >
                Go live on devnet
                <span aria-hidden="true">-&gt;</span>
              </Link>
              <p className="relative mt-2.5 text-center font-mono text-[9px] text-white/25">
                Live execution stays on devnet during this release.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
