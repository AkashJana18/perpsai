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
    n: "I",
    title: "Connect",
    body: "Sign in with your Solana wallet and see your portfolio priced and scored with onchain data.",
  },
  {
    n: "II",
    title: "Describe",
    body: "Long SOL-PERP if funding is under 0.01% and volume is over $100M. The agent drafts the bot.",
  },
  {
    n: "III",
    title: "Paper run",
    body: "The bot trades simulated capital on live data and logs every decision with its reasons.",
  },
  {
    n: "IV",
    title: "Go live",
    body: "Trust the record? The same bot runs on Phoenix perps and prediction markets on Solana.",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-page-bg">
      {/* ambient: vignette, ember glows, grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 130% 85% at 50% -15%, rgba(0,0,0,0.55) 0%, transparent 58%), radial-gradient(720px 480px at 15% 8%, rgba(217,164,65,0.10), transparent 62%), radial-gradient(640px 460px at 94% 92%, rgba(143,106,30,0.12), transparent 65%), radial-gradient(420px 300px at 72% 30%, rgba(242,199,110,0.05), transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.028) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "linear-gradient(#000 45%, transparent)",
            WebkitMaskImage: "linear-gradient(#000 45%, transparent)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* nav */}
        <header className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-full bg-gradient-to-br from-accent-2 to-accent-deep font-display text-sm font-semibold text-accent-ink shadow-glow-soft">
              P
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              PerpsAI
            </span>
            <span className="rounded-[6px] border border-line bg-badge px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/50">
              working name
            </span>
          </div>
          <nav className="hidden items-center gap-6 sm:flex">
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-white/60 transition-colors hover:text-accent-highlight"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="/terminal"
            className="rounded-full bg-button px-4 py-2 text-sm font-medium shadow-hairline transition-colors hover:bg-button-hover"
          >
            Launch app
          </a>
        </header>

        {/* hero */}
        <section className="relative py-16 sm:py-24">
          <div aria-hidden className="beam-gold" />
          <div className="relative max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-[6px] border border-accent/25 bg-panel px-3 py-1 font-mono text-xs tracking-wide text-accent-highlight shadow-glow-soft">
              <span className="size-1.5 animate-ember rounded-full bg-accent shadow-[0_0_8px_2px_rgba(217,164,65,0.55)]" />
              Live on Solana, December 2026
            </div>
            <h1 className="font-display text-5xl font-medium leading-[1.04] tracking-tight sm:text-7xl">
              Trade perps and prediction markets with an agent that{" "}
              <em className="font-display italic text-gradient-gold">
                shows its work
              </em>
              .
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
              Describe a strategy in chat. PerpsAI builds the bot, paper-trades
              it on live data, explains every decision, then lets it run on
              Phoenix perps and prediction markets on Solana.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/terminal"
                className="rounded-full bg-gradient-to-r from-accent-2 via-accent to-accent-deep px-6 py-3 text-sm font-semibold text-accent-ink shadow-glow-soft transition-all hover:opacity-95 hover:shadow-glow"
              >
                Try the paper mode
              </a>
              <a
                href="https://github.com/AkashJana18/perpsai"
                className="rounded-full border border-line bg-button px-6 py-3 text-sm font-medium text-white/80 shadow-hairline transition-colors hover:bg-button-hover"
              >
                View source
              </a>
              <span className="font-mono text-xs text-white/40">
                no custody, paper first, devnet live
              </span>
            </div>
          </div>

          {/* stats */}
          <div className="relative mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-panel shadow-panel sm:grid-cols-4">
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
                <div className="font-display text-2xl font-semibold text-accent-highlight sm:text-3xl">
                  {value}
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-white/50">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* features */}
        <section id="product" className="scroll-mt-16 py-16">
          <div className="mb-8 flex items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Product
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-accent/40 via-line to-transparent" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-line bg-panel p-6 shadow-panel transition-all hover:border-accent/30 hover:shadow-glow-soft"
              >
                <h3 className="font-display text-xl font-semibold tracking-tight">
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
          <div className="mb-8 flex items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              How it works
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-accent/40 via-line to-transparent" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.n}
                className="rounded-xl border border-line bg-panel p-6 shadow-panel transition-all hover:border-accent/30 hover:shadow-glow-soft"
              >
                <div className="font-display text-xl italic text-accent">
                  {step.n}
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-xl border border-line bg-card p-6">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">
              the loop
            </div>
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
              <span className="grid size-6 place-items-center rounded-full bg-gradient-to-br from-accent-2 to-accent-deep font-display text-xs font-semibold text-accent-ink shadow-glow-soft">
                P
              </span>
              <span className="font-display text-base font-semibold">
                PerpsAI
              </span>
            </div>
            <p className="flex items-center gap-2 font-mono text-xs text-white/50">
              <span className="size-1.5 rounded-full bg-cg-green" />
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
