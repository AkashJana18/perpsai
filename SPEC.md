# PerpsAI (working name) Product Specification

Version: 0.1.0
Date: 2026-12-02
Status: Active development

## 1. Overview

PerpsAI is an AI-native trading copilot for Solana perpetuals and prediction
markets. A trader describes a strategy in chat, the agent converts it into a
bot with entry gates and exit rules, paper-trades it on live market data, and
logs every simulated decision with the data behind it. When the trader trusts
the record, the same bot can go live.

Working name: PerpsAI. Candidate brand names: Straddle (straddle.trade),
Caddie, Marker. See docs/design-reference.md for brand direction.

One-liner: "Describe a strategy in chat. PerpsAI builds the bot, paper-trades
it on live data, shows you why every trade was made, then lets it run on
perps and prediction markets on Solana."

## 2. Why this exists

Validation, in order of strength:

1. Two hackathons are open right now and both reward exactly this product.
   The Solana Foundation Perps and Prediction Markets hackathon (Dec 1-8,
   $50k main track) asks for bots, agents, analytics and risk dashboards.
   The CoinGecko x Superteam Long Tail hackathon (Dec 1-15, $100k+ pool)
   has an AI Agents track whose reference build is nearly this product.
2. Trenchers.ai raised roughly $330k for an AI-native Solana trading
   terminal. Its loop (chat to strategy, paper first, then live) is proven
   with users. PerpsAI applies the same loop to perps and prediction
   markets, a lane Trenchers does not cover.
3. Colosseum prize history shows judges repeatedly reward this space:
   Agent Arc (AI trading terminal, 3rd in AI, Breakout), Capitola
   (prediction market aggregator, 1st Consumer Apps, Cypherpunk), Pythia
   (prediction market platform, University Award).

## 3. Goals and non-goals

### Goals (this hackathon cycle)

- Ship a working end-to-end loop: chat -> strategy -> paper bot -> decision
  log -> devnet live execution, before Dec 7.
- Use CoinGecko API as the market data brain and credit it on every screen.
- Use Solana execution surfaces (Phoenix perps, PREDICT
  pm-AMM) for paper and devnet live modes.
- Look and feel as professional as Trenchers.ai on day one.

### Non-goals (explicit)

- No custodial wallets. Users connect their own Solana wallet (Solflare
  first, then any Wallet Standard extension); the product never holds
  funds in v1.
- No Rust programs in v1. All execution goes through existing venues via
  their SDKs.
- No mainnet live execution with real funds during the hackathon. Paper on
  live data is the must-have; devnet live is the nice-to-have.
- No memecoin sniping, launch tracking, or copy-trading features.
- No strategy marketplace in v1 (P2 territory).

## 4. Users

Primary: Solana traders who already use Phoenix or prediction markets and want
an agent that trades their rules while they are away, with receipts for every
decision.

Secondary: new traders who want to learn with zero risk. The free paper mode
with an explained decision log is the onboarding path.

Assumption to keep in view: v1 users are assumed to already have a Solana
wallet and basic trading vocabulary. Fiat on-ramps are out of scope.

## 5. Core loop

1. Connect. Wallet auth, portfolio view with CoinGecko onchain balances and
   PnL per holding.
2. Describe. Chat message becomes a structured strategy: market, direction,
   entry gates, exit rules, risk limits. The agent asks clarifying questions
   instead of guessing.
3. Paper trade. The bot runs on live data (Phoenix funding and order book
   depth, CoinGecko prices, volume, news and trending) and simulates
   fills. Paper fills use realistic slippage assumptions.
4. Decision log. Every simulated trade is logged with the data that
   triggered it, and every number links to its source call. This is the
   trust layer and the main differentiator.
5. Go live. Same bot executes on devnet (pm-AMM devnet faucets) during
   the hackathon. Phoenix mainnet execution is post-hackathon.

## 6. Features

### P0 (must ship by Dec 7, Perps submission)

- Wallet connect (native Solana wallet adapter: Solflare pinned first,
  Phantom, then any installed Wallet Standard extension) and portfolio
  view from CoinGecko onchain endpoints.
- Chat composer with agent responses; strategy extraction to structured
  JSON (market, direction, entry gates, exit rules, risk).
- Paper engine running against live data for Phoenix SOL-PERP (funding rate,
  spread, depth, and volume gates) and one prediction market (implied
  probability gate).
- Decision log with per-trade reasons and source-cited numbers.
- One live devnet execution: create a market through the PREDICT pm-AMM.
- Landing page with pitch, live demo link, and attribution footer.
- "Data by CoinGecko API" attribution wherever CoinGecko data appears.

### P1 (by Dec 14, Long Tail submission)

- Prediction layer: implied probability vs CoinGecko price disagreement
  badge for pm-AMM markets.
- "Create a market from chat" using @pm-amm/sdk on devnet (claims the
  PREDICT Spark bounty only if pm-AMM is a core part, which this makes
  true).
- News and sentiment entry gate via CoinGecko /news and /insights.
- Telegram alert when an entry gate fires.
- Strategy list with paper PnL, win rate, and recent decisions.
- Settings: paper slippage, default risk limits.

### P2 (post-hackathon)

- Mainnet live execution behind explicit risk confirmation.
- Multi-wallet, copy of public strategies, streak and rewards.
- Strategy marketplace with verified paper records.
- Agent API for third-party apps.

## 7. Hackathon fit

Perps and Prediction Markets (closes Dec 8, 4pm ET): primary category
"Trading: bots and agents". Also touches "Perpetuals: margin and risk
engines" (gates) and "Prediction markets: tools for creating markets"
(pm-AMM integration). Judges: World, Phoenix, Solflare.

Long Tail (closes Dec 15, 23:59 UTC): track "AI Agents". Required
submission fields: public GitHub repo, demo video up to 3 minutes, project
name and one-line pitch, CoinGecko API role, Solana usage, team X handles.

## 8. Architecture

Layers, top to bottom:

- Web app: Next.js App Router, React, TypeScript, Tailwind CSS v4. Server
  components for data pages, client components for the terminal shell and
  chat.
- API routes: proxy for CoinGecko (key stays server-side), LLM orchestration,
  strategy CRUD, paper engine ticks, decision log queries.
- Services:
  - marketdata: CoinGecko Pro API client (onchain, news, insights,
    trending, market charts).
  - venues: Phoenix perps API reads (funding, order book) plus @pm-amm/sdk;
    @pm-amm/sdk for market creation and swaps.
  - llm: provider-agnostic chat and strategy extraction with tool calls.
    Provider selected by env var (defaults to OpenAI-compatible endpoint).
  - paper: the simulation engine. Pure TypeScript, deterministic, fed by
    live data snapshots. All fills and decisions persisted.
  - alerts: Telegram webhook notifications.
- Persistence: Supabase (Postgres) for users, strategies, bot runs, paper
  fills, decision log. Local dev fallback documented in README.

Data flow for a paper tick:

1. Cron or manual tick fetches a snapshot (Phoenix funding and book depth,
   CoinGecko price and volume;
   CoinGecko price and 24h change; optional news).
2. For each active paper strategy, gates are evaluated against the
   snapshot.
3. Gate pass produces a simulated order; slippage model applied; fill
   recorded with the triggering data attached.
4. Decision log entry rendered with source links.

LLM flow for chat:

1. User message -> llm.chat with tool access to read-only market tools.
2. If the user described a strategy, llm.extractStrategy returns JSON
   matching the Strategy schema; invalid fields trigger clarifying
   questions.
3. Strategy persisted, bot created in paper mode by default.

## 9. Stack and integrations

| Layer | Choice |
| --- | --- |
| Framework | Next.js (App Router), React, TypeScript |
| Styling | Tailwind CSS v4 with design tokens from docs/design-reference.md |
| Fonts | Geist and Geist Mono (next/font) |
| Auth | @solana/wallet-adapter-react: Solflare first, Phantom, then auto-detected Wallet Standard extensions |
| Market data | CoinGecko Pro API, Analyst plan (free until Dec 31) |
| Perps | Phoenix REST (perp-api.phoenix.trade funding and order book) |
| Prediction markets | @pm-amm/sdk (PREDICT pm-AMM) |
| LLM | OpenAI-compatible provider via env (OPENAI_API_KEY or ANTHROPIC_API_KEY) |
| Persistence | Supabase Postgres |
| Alerts | Telegram Bot API |
| Hosting | Vercel |

## 10. CoinGecko endpoint surface used

- /onchain/wallets/{address}/balances and /pnl (portfolio)
- /onchain/simple/networks/solana/token_price/{address} (live price)
- /coins/{id}/market_chart/range (charts)
- /news, /insights, /search/trending, /coins/top_gainers_losers (agent
  context)
- /onchain/networks/{network}/tokens/multi/{addresses},
  /onchain/networks/{network}/tokens/{address}/top_holders and
  /top_traders (prediction and perp context)
- /onchain/pools/megafilter (liquidity checks)

Rules: keys live only in env; attribution "Data by CoinGecko API" on every
surface showing their data; no leaked keys, ever.

## 11. Design system

See docs/design-reference.md. Summary: near-black terminal aesthetic on
Trenchers' neutral scale (#0f0f0f page), Geist type with tabular numerals
for all numbers, 10px base radius, hairline inset shadows, PnL green
#2fe0a4 and red #ec397a, Solana gradient as the brand accent, mobile-first
with bottom tab navigation.

## 12. Revenue model (pitch stage)

1. Execution fees plus venue referral rev share on live agent volume.
2. Subscriptions: free (paper plus limited), Pro, Power.
3. Strategy marketplace split later.

Free paper tier is the growth and trust engine; fees only exist where real
volume flows.

## 13. Milestones

- 2026-12-02: repo, spec, design system, scaffold.
- 2026-12-04: portfolio and chat to strategy loop working.
- 2026-12-06: paper engine with decision log on live data.
- 2026-12-07: demo video, Perps submission (deadline Dec 8, 4pm ET).
- 2026-12-14: pm-AMM feature, Long Tail submission (deadline Dec 15,
  23:59 UTC).
- 2026-12-22: Long Tail results.
- Parallel from Dec 8: Colosseum Eternal sprint start, Solana Foundation
  grant draft.

## 14. Risks and mitigations

- Six-day deadline: paper-first scope; live execution is devnet only.
- API key exposure: server-side proxying, env only, env.example.
- LLM nondeterminism in strategy extraction: strict JSON schema,
  validation, clarifying questions, deterministic paper engine.
- Trading tool compliance: no financial advice copy; educational framing;
  no custody in v1.
- pm-AMM is new and unaudited: devnet only during hackathon, clearly
  labeled as experimental.

## 15. Repository conventions

See AGENTS.md. Conventional Commits, atomic and modular commits, scope
labels per layer. No em dash, en dash, or other banned dash characters in
any file or commit message.
