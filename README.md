# PerpsAI

AI-native trading copilot for Solana perpetuals and prediction markets.
Describe a strategy in chat. PerpsAI builds the bot, paper-trades it on
live data, shows you why every trade was made, then lets it run on Drift
and prediction markets on Solana.

Built for the Solana Foundation Perps and Prediction Markets hackathon
(Dec 1-8) and the CoinGecko x Superteam Long Tail hackathon (Dec 1-15).

## Docs

- SPEC.md: product specification, scope, milestones.
- AGENTS.md: commit and coding rules for everyone working here.
- docs/design-reference.md: design tokens and component recipes.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS v4, Privy, CoinGecko Pro
API, Drift SDK and Data API, PREDICT pm-AMM SDK, Supabase, Telegram.

## Getting started

1. `cp .env.example .env.local` and fill in the keys (CoinGecko, LLM
   provider, Supabase, Privy, Telegram). Never commit keys.
2. `npm install`
3. `npm run dev`

## Rules

- Conventional Commits, atomic and modular (see AGENTS.md).
- Credit "Data by CoinGecko API" wherever CoinGecko data appears.
- Paper and devnet only during the hackathon. No custody, no mainnet
  live trading, no financial advice.
