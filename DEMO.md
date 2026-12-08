# Demo script for the 3-minute submission video

Use this order when recording. Each section has a target timestamp and the
exact beats to hit. Keep the terminal at http://localhost:3000/terminal and
screen-record the browser plus your voice.

## 0:00 to 0:20: The hook

Say the one-liner: "Describe a strategy in chat. PerpsAI turns it into a bot
that paper-trades Solana perps and prediction markets on live data, logs
every decision with the data behind it, then goes live."

Show the terminal dashboard: live market strip (SOL, BTC, ETH prices from
CoinGecko), the agent chat, the decision log. Point at the live badge on the
market cards.

## 0:20 to 0:50: Live portfolio

Click Connect wallet, sign in with email or Google, and let Privy create the
embedded Solana wallet. Show the portfolio panel switching from sample data
to live onchain balances and 24h PnL from CoinGecko. Say: "no custody, no
seed phrase, real onchain data."

## 0:50 to 1:50: Chat to strategy to paper tick

Type in chat: "long SOL-PERP if funding is under 0.01% and volume is above
$100M, stop at 5%, take profit at 15%". The agent returns the strategy card
with gates, exits, and risk. Click Start paper bot. Say: "paper mode first,
so nobody risks real money on an unproven bot."

Scroll to the decision log and click Run paper tick. Point at the new row:
the action, the size, and the gate trigger with the actual live numbers.
Toggle auto to on and say "it re-checks every minute."

## 1:50 to 2:40: Create a prediction market from chat

Type in chat: "create a market: will SOL be above $100 by March 2027?". The
agent returns the market request card. Click Create on devnet. Show the live
market link opening on Solscan (the market is seeded with 50 mUSDC at 50/50
odds through the PREDICT pm-AMM). Say: "one engine, two ways to express a
view: trade the price, or create the market."

## 2:40 to 3:00: The pitch

Close with: the decision log is the trust layer, paper is the funnel, live
execution and fees come after users see the record. Built for the Perps and
Prediction Markets hackathon, with data by CoinGecko.

## Recording notes

- Record at 1080p, browser zoom 100%, dark mode only.
- If Phoenix funding shows "data unavailable", say the value comes from
  the Phoenix perps API when reachable and note the volume gate is live.
- Keep the browser console closed. No terminal output needed on screen.
- Upload to YouTube or Loom, link visible to anyone.
- Cut nothing: judges want a working product, not a montage.

## Submission fields (both hackathons)

- One-liner: "Describe a strategy in chat; PerpsAI turns it into a bot that
  paper-trades Solana perps and prediction markets on live data, logs every
  decision with the data behind it, then goes live."
- CoinGecko role: market strip, portfolio balances and PnL, price and volume
  entry gates, trending panel. Data credited on every surface.
- Solana usage: Privy embedded wallets, Phoenix perps data, pm-AMM devnet
  market creation, Solana-native markets.
