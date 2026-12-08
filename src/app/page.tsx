const nav = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how" },
  {
    label: "Spec",
    href: "https://github.com/AkashJana18/perpsai/blob/main/SPEC.md",
    external: true,
  },
];

const features = [
  {
    title: "Describe in chat",
    body: "Write the strategy in plain language. The agent turns it into entry gates, exit rules, and risk limits, and asks before it guesses.",
  },
  {
    title: "Paper trade on live data",
    body: "Your bot runs against live Phoenix funding, order book depth, and CoinGecko prices. Zero risk, real market conditions.",
  },
  {
    title: "Decision log",
    body: "Every trade comes with the data that triggered it, and every number links to its source call. No black boxes.",
  },
  {
    title: "Prediction edge",
    body: "The agent compares market-implied odds on the pm-AMM against CoinGecko prices and flags disagreement.",
  },
];

const steps = [
  {
    n: "01",
    title: "Connect",
    body: "Sign in with your Solana wallet and see your portfolio priced and scored with onchain data.",
  },
  {
    n: "02",
    title: "Describe",
    body: "Long SOL-PERP if funding is under 0.01% and 24h volume is over $100M. The agent drafts the bot.",
  },
  {
    n: "03",
    title: "Paper run",
    body: "The bot trades simulated capital on live data and logs every decision with its reasons.",
  },
  {
    n: "04",
    title: "Go live",
    body: "Trust the record? The same bot runs on Phoenix perps and prediction markets on Solana.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-page-bg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* nav */}
        <header className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-[10px] bg-gradient-to-br from-accent to-accent-2 font-mono text-sm font-bold text-accent-ink shadow-glow-soft">
              P
            </span>
            <span className="font-semibold tracking-tight">PerpsAI</span>
            <span className="rounded-full border border-line bg-badge px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/50">
              working name
            </span>
          </div>
          <nav className="hidden items-center gap-6 sm:flex">
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-white/60 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="/terminal"
            className="rounded-[10px] bg-button px-4 py-2 text-sm font-medium shadow-hairline transition-colors hover:bg-button-hover"
          >
            Launch app
          </a>
        </header>

        {/* hero */}
        <section className="relative py-16 sm:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(640px 440px at 78% 42%, rgba(141,198,63,0.14), transparent 70%), radial-gradient(560px 400px at 94% 72%, rgba(0,147,218,0.16), transparent 70%), radial-gradient(420px 300px at 30% 85%, rgba(184,233,134,0.07), transparent 70%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage: "linear-gradient(#000 55%, transparent)",
              WebkitMaskImage: "linear-gradient(#000 55%, transparent)",
            }}
          />
          <div className="relative max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 font-mono text-xs text-white/60 shadow-glow-soft">
              <span className="size-1.5 rounded-full bg-accent shadow-[0_0_8px_2px_rgba(141,198,63,0.5)]" />
              Live on Solana, December 2026
            </div>
            <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              Trade perps and prediction markets with an agent that{" "}
              <span className="text-gradient-accent">shows its work</span>.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
              Describe a strategy in chat. PerpsAI builds the bot, paper-trades
              it on live data, explains every decision, then lets it run on
              Phoenix perps and prediction markets on Solana.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/terminal"
                className="rounded-[10px] bg-gradient-to-r from-accent to-accent-2 px-5 py-2.5 text-sm font-semibold text-accent-ink shadow-glow-soft transition-all hover:opacity-95 hover:shadow-glow"
              >
                Try the paper mode
              </a>
              <a
                href="https://github.com/AkashJana18/perpsai"
                className="rounded-[10px] border border-line bg-button px-5 py-2.5 text-sm font-medium text-white/80 shadow-hairline transition-colors hover:bg-button-hover"
              >
                View source
              </a>
              <span className="font-mono text-xs text-white/40">
                no custody, paper first, devnet live
              </span>
            </div>
          </div>

          {/* stats */}
          <div className="relative mt-14 grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-panel shadow-panel sm:grid-cols-4">
            {[
              ["2", "hackathons entered"],
              ["$150k+", "prize pools on the line"],
              ["paper first", "zero risk to start"],
              ["1 log", "every trade explained"],
            ].map(([value, label], i) => (
              <div
                key={label}
                className="border-line p-5"
                style={{
                  borderLeftWidth: i % 2 === 1 ? 1 : 0,
                  borderTopWidth: i > 1 ? 1 : 0,
                }}
              >
                <div className="font-mono text-xl font-semibold text-white sm:text-2xl">
                  {value}
                </div>
                <div className="mt-1 text-xs text-white/50">{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* features */}
        <section id="product" className="scroll-mt-16 py-16">
          <div className="mb-8 flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              Product
            </span>
            <div className="h-px flex-1 bg-line" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-line bg-panel p-6 shadow-panel transition-colors hover:border-line-strong"
              >
                <h3 className="font-semibold tracking-tight">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {feature.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* how it works */}
        <section id="how" className="scroll-mt-16 py-16">
          <div className="mb-8 flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              How it works
            </span>
            <div className="h-px flex-1 bg-line" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.n}
                className="rounded-xl border border-line bg-panel p-6 shadow-panel"
              >
                <div className="font-mono text-xs text-white/40">{step.n}</div>
                <h3 className="mt-3 font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-xl border border-line bg-card p-6">
            <div className="font-mono text-xs text-white/40">the loop</div>
            <p className="mt-2 font-mono text-sm leading-relaxed text-white/80">
              chat &rarr; strategy &rarr; paper bot &rarr; decision log &rarr;
              live
            </p>
          </div>
        </section>

        {/* footer */}
        <footer className="border-t border-line py-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="grid size-6 place-items-center rounded-md bg-gradient-to-br from-accent to-accent-2 font-mono text-xs font-bold text-accent-ink shadow-glow-soft">
                P
              </span>
              <span className="text-sm font-medium">PerpsAI</span>
            </div>
            <p className="font-mono text-xs text-white/50">
              Data by CoinGecko API. Built for the Perps and Prediction Markets
              and Long Tail hackathons.
            </p>
            <p className="text-xs text-white/40">
              Educational tool. Not financial advice.
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
