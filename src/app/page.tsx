import Link from "next/link";
import { AgentBento } from "@/components/landing/agent-bento";
import { FirstTrade } from "@/components/landing/first-trade";
import { PaperLive } from "@/components/landing/paper-live";
import { Reveal } from "@/components/landing/reveal";
import { Spotlight } from "@/components/landing/spotlight";
import { TerminalPreview } from "@/components/landing/terminal-preview";
import { Logo, LogoMark } from "@/components/ui/logo";

const nav = [
  { label: "Product", href: "#product" },
  { label: "Agents", href: "#agents" },
  { label: "How it works", href: "#how" },
  {
    label: "Spec",
    href: "https://github.com/AkashJana18/perpsai/blob/main/SPEC.md",
    external: true,
  },
];

const footer = [
  {
    title: "Product",
    links: [
      { label: "Terminal", href: "/terminal" },
      { label: "Strategies", href: "/terminal/strategies" },
      { label: "Markets", href: "/terminal/markets" },
      { label: "Decision log", href: "/terminal/log" },
    ],
  },
  {
    title: "Build",
    links: [
      {
        label: "Spec",
        href: "https://github.com/AkashJana18/perpsai/blob/main/SPEC.md",
        external: true,
      },
      {
        label: "Source",
        href: "https://github.com/AkashJana18/perpsai",
        external: true,
      },
      {
        label: "Design notes",
        href: "https://github.com/AkashJana18/perpsai/blob/main/docs/design-reference.md",
        external: true,
      },
    ],
  },
  {
    title: "Data",
    links: [
      {
        label: "CoinGecko API",
        href: "https://www.coingecko.com/en/api/attribution",
        external: true,
      },
      {
        label: "Phoenix perps",
        href: "https://phoenix.trade",
        external: true,
      },
      {
        label: "pm-AMM SDK",
        href: "https://www.npmjs.com/package/@pm-amm/sdk",
        external: true,
      },
      { label: "Solana", href: "https://solana.com", external: true },
    ],
  },
];

function SectionIntro({
  label,
  title,
  body,
}: {
  label: string;
  title: string;
  body: string;
}) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
        <span className="size-1.5 animate-ember rounded-full bg-accent" />
        {label}
      </span>
      <h2 className="text-balance text-[30px] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[38px] md:text-[42px]">
        {title}
      </h2>
      <p className="max-w-xl text-pretty text-[15px] leading-[1.7] text-white/50 md:text-base">
        {body}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-page-bg">
      {/* fixed nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#08080a]/70 backdrop-blur-xl">
        <nav className="mx-auto flex h-[62px] w-full max-w-6xl items-center justify-between gap-2 px-5 md:px-8">
          <Link
            href="/"
            className="flex min-w-0 items-center outline-none focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Logo size={22} />
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="text-[13px] text-white/50 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#how"
              className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/45 transition-colors hover:text-white/70 lg:inline-flex"
            >
              <span className="size-1.5 animate-ember rounded-full bg-accent" />
              Live on Solana
            </a>
            <Link
              href="/terminal"
              className="inline-flex h-9 items-center rounded-lg bg-white px-3.5 text-[13px] font-semibold text-black transition-colors hover:bg-white/90"
            >
              Launch terminal
            </Link>
          </div>
        </nav>
      </header>

      {/* hero */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pt-[62px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Spotlight />
          <div className="absolute inset-0 landing-grid opacity-50 mask-fade-b" />
          <div className="absolute left-1/2 top-[62px] h-40 w-px -translate-x-1/2 bg-gradient-to-b from-accent/50 via-accent/10 to-transparent" />
          <div className="absolute -left-40 top-32 size-[34rem] rounded-full bg-accent/[0.07] blur-3xl" />
          <div className="absolute -right-48 bottom-10 size-[30rem] rounded-full bg-cg-blue/[0.08] blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-page-bg" />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-24 pt-16 text-center md:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
              <span className="size-1.5 animate-ember rounded-full bg-accent" />
              Solana perps and prediction markets
            </span>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="mt-7 max-w-[min(1120px,100%)] text-balance text-[42px] font-medium leading-[1.04] tracking-[-0.03em] sm:text-[56px] md:text-[68px] md:tracking-[-0.02em]">
              <span className="block">Build your own strategy.</span>
              <span className="mt-2 block text-white/50 sm:mt-2.5 md:mt-3">
                Let an agent{" "}
                <em className="font-display font-normal italic tracking-normal text-white/90">
                  trade it.
                </em>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mx-auto mt-7 max-w-[640px] text-balance text-[15px] leading-[1.7] text-white/55 sm:mt-8 sm:text-[17px] md:text-[18px]">
              Configure an AI agent for Solana perps and prediction markets,
              then paper trade it first. When the record earns it, go live on
              Phoenix.
            </p>
          </Reveal>

          <Reveal delay={0.18} className="mt-9 flex w-full flex-col items-center gap-3 sm:mt-10">
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <Link
                href="/terminal"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-white px-8 text-[15px] font-semibold text-black transition-colors hover:bg-white/90"
              >
                Start trading
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  -&gt;
                </span>
              </Link>
              <a
                href="#how"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] px-5 text-[14px] font-medium text-white/55 transition-colors hover:text-white"
              >
                See how it works
                <span aria-hidden="true" className="text-white/30">
                  &darr;
                </span>
              </a>
            </div>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/40 sm:text-[10px]">
              Non-custodial <span className="mx-1.5 text-white/15">·</span> Paper
              first <span className="mx-1.5 text-white/15">·</span> Devnet
              execution
            </p>
          </Reveal>
        </div>

        <a
          href="#product"
          className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-white/25 transition-colors hover:text-white/50"
        >
          <span className="font-mono text-[8px] uppercase tracking-[0.2em]">
            scroll
          </span>
          <span aria-hidden="true" className="animate-float text-xs">
            &darr;
          </span>
        </a>
      </section>

      {/* product shot */}
      <section
        id="product"
        className="relative scroll-mt-16 border-t border-white/[0.06]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[70%] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(141,198,63,0.07),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-28">
          <Reveal>
            <SectionIntro
              label="the terminal"
              title="Or take the wheel yourself."
              body="The same terminal gives you live funding, order book depth, price context, and one-click orders on Phoenix. The agent is there when you want it, quiet when you do not."
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-12 md:mt-14">
            <TerminalPreview />
          </Reveal>

          <div className="mt-4 flex flex-col gap-2 font-mono text-[10px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
            <span>
              Live funding from Phoenix. Prediction odds from pm-AMM.{" "}
              <a
                href="https://www.coingecko.com/en/api/attribution"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/45 underline decoration-white/15 underline-offset-2 transition-colors hover:text-white/70"
              >
                Data by CoinGecko API
              </a>
              .
            </span>
            <span className="text-white/30">paper mode shown</span>
          </div>
        </div>
      </section>

      {/* agents */}
      <section
        id="agents"
        className="relative scroll-mt-16 border-t border-white/[0.06]"
      >
        <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
          <Reveal>
            <SectionIntro
              label="agents"
              title="One terminal. Spawnable agents. Full control."
              body="PerpsAI puts research, paper execution, and a decision log in one place. Ask anything, or spawn a new agent with its own rules and capital."
            />
          </Reveal>
          <Reveal delay={0.08} className="mt-12 md:mt-14">
            <AgentBento />
          </Reveal>
        </div>
      </section>

      <FirstTrade />
      <PaperLive />

      {/* final cta */}
      <section className="relative overflow-hidden border-t border-white/[0.06]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Spotlight className="opacity-50" />
          <div className="absolute inset-0 landing-grid opacity-30 mask-fade-x" />
          <div className="absolute left-1/2 top-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.05] blur-3xl" />
        </div>
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 py-28 text-center md:px-8 md:py-36">
          <Reveal>
            <LogoMark className="size-11 animate-float" />
          </Reveal>
          <Reveal delay={0.05}>
            <span className="mt-7 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
              <span className="size-1.5 rounded-full bg-cg-blue" />
              start here
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 max-w-3xl text-balance text-[36px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[48px] md:text-[56px]">
              Trade with an agent that{" "}
              <em className="font-display font-normal italic tracking-normal text-gradient-accent">
                shows its work.
              </em>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 max-w-xl text-pretty text-[15px] leading-[1.7] text-white/50 md:text-base">
              Describe a strategy in plain English. Get a bot, a paper record,
              and every reason behind every trade.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <Link
              href="/terminal"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-white px-8 text-[15px] font-semibold text-black transition-colors hover:bg-white/90"
            >
              Start trading
              <span aria-hidden="true">-&gt;</span>
            </Link>
            <a
              href="https://github.com/AkashJana18/perpsai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-[10px] border border-white/10 bg-white/[0.03] px-6 text-[14px] font-medium text-white/60 transition-colors hover:text-white"
            >
              View source
            </a>
          </Reveal>
          <p className="mt-7 font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
            No custody. No mainnet execution. Full audit trail.
          </p>
        </div>
      </section>

      {/* footer */}
      <footer className="border-t border-white/[0.06] bg-[#070708]">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
          <div className="grid gap-10 md:grid-cols-[1.6fr_repeat(3,1fr)]">
            <div>
              <Link href="/" className="inline-flex">
                <Logo size={22} />
              </Link>
              <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-white/40">
                An AI-native terminal for Solana perps and prediction markets.
                Paper trade on live data, then promote the agent when the record
                earns it.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-white/35">
                <span className="size-1.5 animate-ember rounded-full bg-accent" />
                devnet
              </span>
            </div>

            {footer.map((column) => (
              <div key={column.title}>
                <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
                  {column.title}
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {column.title === "Product" ? (
                        <Link
                          href={link.href}
                          className="text-[13px] text-white/50 transition-colors hover:text-white"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[13px] text-white/50 transition-colors hover:text-white"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 PerpsAI. Educational tool, not financial advice.</p>
            <p>
              Data by{" "}
              <a
                href="https://www.coingecko.com/en/api/attribution"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/45 underline decoration-white/15 underline-offset-2 transition-colors hover:text-white/70"
              >
                CoinGecko API
              </a>
              . Built on Solana.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
