# PerpsAI

AI-native trading copilot for Solana perpetuals and prediction markets.
Describe a strategy in chat. PerpsAI builds the bot, paper-trades it on
live data, shows you why every trade was made, then lets it run on Phoenix
perps and prediction markets on Solana.

Built for the Solana Foundation Perps and Prediction Markets hackathon
(Dec 1-8) and the CoinGecko x Superteam Long Tail hackathon (Dec 1-15).

## Docs

- SPEC.md: product specification, scope, milestones.
- AGENTS.md: commit and coding rules for everyone working here.
- docs/design-reference.md: design tokens and component recipes.

## Stack

Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4, Solana
wallet adapter (Solflare, Phantom, any Wallet Standard extension),
CoinGecko API, Phoenix perps data, PREDICT pm-AMM SDK, Supabase, Telegram.

## What works today

- Agent chat: describe a strategy, get a structured strategy card
  (LLM when keys are set, rule-based fallback otherwise).
- Paper engine: Run paper tick evaluates entry gates against live
  CoinGecko data (price, volume) and Phoenix funding, spread, and depth
  when reachable, and
  logs every decision with its reasons.
- pm-AMM: create a prediction market on devnet from chat.
- Live portfolio: connect your Solana wallet (Solflare, Phantom, or any
  installed extension) and see onchain balances and PnL from CoinGecko.
- Storage: Supabase when configured, in-memory fallback otherwise.
- Paper ticks: run manually from the terminal, or on a one minute
  schedule through Supabase pg_cron. Positions persist in Postgres, so
  serverless restarts do not reset the bot.
- Telegram alerts on paper ENTER and EXIT decisions when configured.

## Getting started

1. `cp .env.example .env.local` and fill in the keys. See the table below.
2. `npm install`
3. `npm run dev`

| Variable | Required | Notes |
| --- | --- | --- |
| COINGECKO_API_KEY | yes for live data | Pro or demo tier, auto-detected |
| NEXT_PUBLIC_SOLANA_RPC_URL | no | Defaults to mainnet-beta public RPC |
| OPENAI_API_KEY + OPENAI_BASE_URL | no | Any OpenAI-compatible API works, Groq free tier included. Agent falls back to rule parsing without it |
| SUPABASE_URL + SUPABASE_ANON_KEY | no | Falls back to in-memory storage |
| CRON_SECRET | no | Guards the scheduled GET /api/paper/tick endpoint |
| TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID | no | Paper tick alerts |
| SOLANA_DEVNET_KEYPAIR_BASE58 | no | pm-AMM builder wallet, auto-generated otherwise |

The pm-AMM builder wallet must hold devnet SOL. Fund it at
https://faucet.solana.com when prompted (the app prints the address).

## Paper ticks

The manual "Run paper tick" button always works. For hands-free ticks,
`.github/workflows/paper-tick.yml` calls `GET /api/paper/tick` every 5
minutes through GitHub Actions. It sends the `PERPSAI_CRON_SECRET`
repository secret as an Authorization bearer. Create that secret from the
same value as `CRON_SECRET` in Vercel. Run the workflow once by hand from
the Actions tab to confirm it. Vercel Hobby only supports daily crons, so
do not add a `vercel.json` cron on Hobby.

Supabase pg_cron is an optional in-database alternative. Do not enable
both at the same time or the engine ticks twice. See
`docs/paper-tick-cron.sql` if you prefer it.

Every tick reads paper positions from Supabase and writes decisions back,
so a cold start cannot double-enter a trade.

## Rules

- Conventional Commits, atomic and modular (see AGENTS.md).
- Credit "Data by CoinGecko API" on the landing page and in this README.
- Paper and devnet only during the hackathon. No custody, no mainnet
  live trading, no financial advice.
