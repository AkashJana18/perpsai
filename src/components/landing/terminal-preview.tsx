import {
  AgentIcon,
  LogIcon,
  MarketsIcon,
  TerminalIcon,
  WalletIcon,
} from "@/components/ui/icons";
import { LogoMark } from "@/components/ui/logo";

function Sparkline() {
  return (
    <svg
      viewBox="0 0 260 70"
      fill="none"
      className="h-14 w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="70">
          <stop stopColor="#8dc63f" stopOpacity="0.28" />
          <stop offset="1" stopColor="#8dc63f" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 56L16 52L30 55L46 43L62 47L78 34L94 39L110 28L126 33L142 20L158 25L174 15L190 20L206 10L222 15L238 7L260 11V70H0V56Z"
        fill="url(#spark-fill)"
      />
      <path
        d="M0 56L16 52L30 55L46 43L62 47L78 34L94 39L110 28L126 33L142 20L158 25L174 15L190 20L206 10L222 15L238 7L260 11"
        stroke="#8dc63f"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="238" cy="7" r="2.6" fill="#a6d45c" />
    </svg>
  );
}

function Rail() {
  const items = [
    { icon: TerminalIcon, active: true },
    { icon: AgentIcon, active: false },
    { icon: MarketsIcon, active: false },
    { icon: LogIcon, active: false },
  ];
  return (
    <div className="hidden w-12 shrink-0 flex-col items-center gap-1 border-r border-white/[0.06] py-3 sm:flex">
      <span className="mb-2">
        <LogoMark className="size-5" />
      </span>
      {items.map(({ icon: Icon, active }, i) => (
        <span
          key={i}
          className={`grid size-8 place-items-center rounded-lg ${
            active
              ? "bg-white/[0.08] text-white"
              : "text-white/30 hover:text-white/60"
          }`}
        >
          <Icon className="size-4" />
        </span>
      ))}
      <span className="mt-auto grid size-8 place-items-center rounded-lg text-white/30">
        <WalletIcon className="size-4" />
      </span>
    </div>
  );
}

function Stat({
  label,
  value,
  tone = "text-white",
}: {
  label: string;
  value: string;
  tone?: string;
}) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-white/[0.015] px-2.5 py-2">
      <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/35">
        {label}
      </div>
      <div className={`mt-0.5 font-mono text-[11px] tabular-nums ${tone}`}>
        {value}
      </div>
    </div>
  );
}

export function TerminalPreview() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-8 -top-8 bottom-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(141,198,63,0.13),transparent_70%)] blur-2xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0d] shadow-[0_60px_160px_-40px_rgba(0,0,0,0.95)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
        />

        {/* window chrome */}
        <div className="flex h-10 items-center justify-between gap-3 border-b border-white/[0.06] bg-white/[0.015] px-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex items-center gap-1">
              <span className="size-2 rounded-full bg-white/15" />
              <span className="size-2 rounded-full bg-white/10" />
              <span className="size-2 rounded-full bg-white/10" />
            </div>
            <div className="flex min-w-0 items-center gap-2 font-mono text-[10px] text-white/40">
              <LogoMark className="size-3.5" />
              <span className="truncate">perpsai / terminal</span>
            </div>
            <span className="hidden rounded border border-accent/30 bg-accent/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-widest text-accent sm:inline">
              paper
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded border border-white/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-widest text-white/40 md:inline-flex">
              <span className="size-1 rounded-full bg-accent" />
              devnet
            </span>
            <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[9px] text-white/60">
              7xKX...9fQm
            </span>
          </div>
        </div>

        <div className="flex">
          <Rail />

          <div className="grid min-w-0 flex-1 lg:grid-cols-[1.12fr_0.88fr]">
            {/* agent column */}
            <div className="min-w-0 border-b border-white/[0.06] p-3.5 lg:border-b-0 lg:border-r">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
                    Agent
                  </span>
                  <span className="size-1 animate-ember rounded-full bg-accent" />
                </div>
                <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-widest text-white/35">
                  paper mode
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
                <div className="flex justify-end">
                  <div className="max-w-[88%] rounded-xl rounded-br-sm bg-gradient-to-br from-accent-2 via-accent to-accent-deep px-3 py-2 text-[11px] leading-relaxed text-accent-ink shadow-glow-soft">
                    Long SOL-PERP when funding is under 0.01% and 24h volume is
                    above $100M. Exit at +3% or -1.5%.
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-[90%] rounded-xl rounded-bl-sm bg-white/[0.055] px-3 py-2 text-[11px] leading-relaxed text-white/65">
                    Drafted. Three entry gates, two exits, and a $500 position
                    cap.
                  </div>
                </div>
              </div>

              <div className="mt-2.5 rounded-xl border border-white/[0.07] bg-black/30 p-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-accent">
                    strategy drafted
                  </span>
                  <span className="rounded border border-accent/25 bg-accent/10 px-1.5 py-0.5 font-mono text-[8px] text-accent">
                    gates pass
                  </span>
                </div>
                <div className="mt-1.5 font-mono text-[11px] font-medium text-white">
                  LONG SOL-PERP
                </div>
                <dl className="mt-2 space-y-1 font-mono text-[9px] leading-relaxed">
                  <div className="flex gap-2">
                    <dt className="w-9 shrink-0 text-white/30">gates</dt>
                    <dd className="text-white/55">
                      funding &lt; 0.0100% · volume &gt; $100M · spread &lt; 2bps
                    </dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-9 shrink-0 text-white/30">exits</dt>
                    <dd className="text-white/55">take +3.0% · stop -1.5%</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-9 shrink-0 text-white/30">risk</dt>
                    <dd className="text-white/55">
                      $500 max position · 2 concurrent
                    </dd>
                  </div>
                </dl>
                <div className="mt-2.5 flex items-center gap-1.5">
                  <span className="rounded bg-accent px-2 py-1 font-mono text-[9px] font-semibold text-accent-ink">
                    Start bot
                  </span>
                  <span className="rounded border border-white/10 px-2 py-1 font-mono text-[9px] text-white/50">
                    Edit gates
                  </span>
                </div>
              </div>
            </div>

            {/* market column */}
            <div className="min-w-0 p-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="grid size-5 place-items-center rounded-full bg-gradient-to-br from-[#9945ff] to-[#14f195] font-mono text-[8px] font-bold text-black">
                    S
                  </span>
                  <span className="font-mono text-[10px] font-medium text-white/80">
                    SOL-PERP
                  </span>
                  <span className="font-mono text-[8px] text-white/30">
                    phoenix
                  </span>
                </div>
                <span className="font-mono text-[9px] text-up">+1.84%</span>
              </div>

              <div className="mt-2 flex items-end justify-between gap-3">
                <div>
                  <div className="font-mono text-lg font-semibold tabular-nums tracking-tight">
                    $198.42
                  </div>
                  <div className="font-mono text-[8px] uppercase tracking-widest text-white/30">
                    mark price
                  </div>
                </div>
                <div className="w-32">
                  <Sparkline />
                </div>
              </div>

              <div className="mt-2 grid grid-cols-2 gap-1.5">
                <Stat label="funding 1h" value="0.0071%" tone="text-up" />
                <Stat label="open interest" value="$412.8M" />
                <Stat label="24h volume" value="$184.2M" />
                <Stat label="spread" value="1.4 bps" />
              </div>

              <div className="mt-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/35">
                    prediction
                  </span>
                  <span className="font-mono text-[8px] text-cg-blue">
                    pm-amm
                  </span>
                </div>
                <div className="mt-1 text-[10px] leading-snug text-white/70">
                  Will SOL close above $200 on Dec 31?
                </div>
                <div className="mt-2 space-y-1.5">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[8px]">
                      <span className="text-white/40">YES</span>
                      <span className="text-accent">62¢</span>
                    </div>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-accent-2 to-accent" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between font-mono text-[8px]">
                      <span className="text-white/40">NO</span>
                      <span className="text-white/55">38¢</span>
                    </div>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className="h-full w-[38%] rounded-full bg-white/20" />
                    </div>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-white/[0.06] pt-1.5 font-mono text-[8px]">
                  <span className="text-white/30">edge vs spot</span>
                  <span className="text-up">+4.2 pts</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* decision log strip */}
        <div className="border-t border-white/[0.06] bg-black/25">
          <div className="flex items-center justify-between px-3 py-1.5">
            <div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-white/35">
              <LogIcon className="size-3" />
              decision log
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[8px] text-white/30">
              <span className="size-1 animate-ember rounded-full bg-accent" />
              live
            </div>
          </div>
          <div className="divide-y divide-white/[0.05] border-t border-white/[0.05]">
            {[
              {
                time: "12:41:07",
                action: "ENTER LONG",
                reason: "funding 0.0071% < 0.0100%, volume $184M, spread 1.4bps",
                tone: "text-up",
              },
              {
                time: "12:41:07",
                action: "POSITION OPENED",
                reason: "$500 notional, stop -1.5%, take +3.0%",
                tone: "text-white/70",
              },
              {
                time: "12:39:52",
                action: "SKIP ETH-PERP",
                reason: "funding 0.0142% above gate",
                tone: "text-white/40",
              },
            ].map((row) => (
              <div
                key={`${row.time}-${row.action}`}
                className="grid grid-cols-[52px_92px_1fr] items-center gap-2 px-3 py-1.5 font-mono text-[9px]"
              >
                <span className="text-white/25">{row.time}</span>
                <span className={row.tone}>{row.action}</span>
                <span className="truncate text-white/35">{row.reason}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
