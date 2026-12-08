import { coingecko } from "@/lib/marketdata/coingecko";
import { getFundingRatePercentPerHour, getOrderBook } from "@/lib/venues/phoenix";
import type { MarketSnapshot } from "@/lib/paper/engine";
import type { Strategy } from "@/types/strategy";

/**
 * CoinGecko coin id per known market symbol. Unknown markets fall back to
 * the demo provider.
 */
const MARKET_COIN_IDS: Record<string, string> = {
  "SOL-PERP": "solana",
  "BTC-PERP": "bitcoin",
  "ETH-PERP": "ethereum",
};

/**
 * Phoenix order book symbol per known market symbol. Markets outside this
 * map skip Phoenix reads.
 */
const MARKET_PHOENIX_SYMBOLS: Record<string, string> = {
  "SOL-PERP": "SOL",
  "BTC-PERP": "BTC",
  "ETH-PERP": "ETH",
};

function lastVolumeUsd(chart: Awaited<ReturnType<typeof coingecko.marketChartRange>>): number | null {
  const volumes = chart.total_volumes;
  if (!Array.isArray(volumes) || volumes.length === 0) return null;
  const last = volumes[volumes.length - 1];
  return Array.isArray(last) && last.length > 1 ? last[1] : null;
}

async function liveSnapshot(strategy: Strategy): Promise<MarketSnapshot | null> {
  const coinId = MARKET_COIN_IDS[strategy.market];
  if (!coinId) return null;

  try {
    const chart = await coingecko.marketChartRange(coinId, 1);
    const prices = chart.prices;
    if (!Array.isArray(prices) || prices.length === 0) return null;
    const last = prices[prices.length - 1];
    if (!Array.isArray(last) || last.length < 2) return null;
    const price = last[1];

    const phoenixSymbol = MARKET_PHOENIX_SYMBOLS[strategy.market];
    const [funding, book] =
      strategy.kind === "perp" && phoenixSymbol
        ? await Promise.all([
            getFundingRatePercentPerHour(phoenixSymbol),
            getOrderBook(phoenixSymbol),
          ])
        : [null, { spreadBps: null, depthUsd: null }];

    const implied = strategy.kind !== "perp" ? price * 100 : null;

    return {
      market: strategy.market,
      price,
      fundingRatePercent: funding,
      volume24hUsd: lastVolumeUsd(chart),
      impliedProbabilityPercent: implied,
      spreadBps: book.spreadBps,
      depthUsd: book.depthUsd,
      source: "live",
    };
  } catch {
    return null;
  }
}

function demoSnapshot(strategy: Strategy): MarketSnapshot {
  const minute = Math.floor(Date.now() / 60_000);
  const tick = minute % 10;

  const demoPrices: Record<string, number> = {
    "SOL-PERP": 71.43,
    "BTC-PERP": 104_320,
    "ETH-PERP": 3_942,
  };
  const demoVolumes: Record<string, number> = {
    "SOL-PERP": 1.2e9,
    "BTC-PERP": 4.8e9,
    "ETH-PERP": 2.1e9,
  };

  const price = (demoPrices[strategy.market] ?? 100) * (1 + (tick - 5) * 0.004);
  const funding = tick < 5 ? 0.007 : 0.012;

  return {
    market: strategy.market,
    price: Number(price.toFixed(strategy.kind === "perp" ? 2 : 4)),
    fundingRatePercent: strategy.kind === "perp" ? funding : null,
    volume24hUsd: demoVolumes[strategy.market] ?? 100_000_000,
    impliedProbabilityPercent:
      strategy.kind !== "perp" ? price : null,
    spreadBps: strategy.kind === "perp" ? 2 + tick : null,
    depthUsd: strategy.kind === "perp" ? 2_500_000 - tick * 50_000 : null,
    source: "demo",
  };
}

export async function getSnapshot(
  strategy: Strategy,
): Promise<MarketSnapshot> {
  const live = await liveSnapshot(strategy);
  return live ?? demoSnapshot(strategy);
}
