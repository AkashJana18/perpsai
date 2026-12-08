import type {
  MarketChartResponse,
  PortfolioSummary,
  TokenPriceResponse,
  TrendingResponse,
  WalletBalancesResponse,
  WalletPnlResponse,
} from "@/types/market";

const PRO_BASE = "https://pro-api.coingecko.com/api/v3";
const DEMO_BASE = "https://api.coingecko.com/api/v3";

export class MarketDataError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MarketDataError";
  }
}

/**
 * CoinGecko keys come in two tiers. Pro and Analyst keys hit the pro-api
 * host with x-cg-pro-api-key. Free demo keys hit the public host with
 * x-cg-demo-api-key. We try the configured tier and fall back to the demo
 * host when the API tells us the key is a demo key (error_code 10011).
 */
let demoTierDetected = false;

function keyFor(base: string): string {
  return base === DEMO_BASE ? "x-cg-demo-api-key" : "x-cg-pro-api-key";
}

async function tryFetch(
  base: string,
  key: string,
  path: string,
  params: Record<string, string | number>,
): Promise<Response> {
  const url = new URL(path.replace(/^\//, ""), `${base}/`);
  for (const [name, value] of Object.entries(params)) {
    url.searchParams.set(name, String(value));
  }
  return fetch(url, {
    headers: { [keyFor(base)]: key },
    next: { revalidate: 60 },
  });
}

async function cgFetch<T>(
  path: string,
  params?: Record<string, string | number>,
): Promise<T> {
  const key = process.env.COINGECKO_API_KEY;
  if (!key) {
    throw new MarketDataError("COINGECKO_API_KEY is not set");
  }

  const preferred =
    process.env.COINGECKO_API_BASE === "demo" || demoTierDetected
      ? DEMO_BASE
      : PRO_BASE;

  let res = await tryFetch(preferred, key, path, params ?? {});

  if (!res.ok && preferred === PRO_BASE) {
    const body = (await res.clone().json().catch(() => null)) as {
      error_code?: number;
    } | null;
    if (res.status === 400 && body?.error_code === 10011) {
      demoTierDetected = true;
      res = await tryFetch(DEMO_BASE, key, path, params ?? {});
    }
  }

  if (!res.ok) {
    throw new MarketDataError(`CoinGecko responded with ${res.status}`);
  }
  return (await res.json()) as T;
}

export const coingecko = {
  tokenPrice(network: string, addresses: string[]) {
    return cgFetch<TokenPriceResponse>(
      `/onchain/simple/networks/${network}/token_price/${addresses.join(",")}`,
      { include_24hr_price_change: "true" },
    );
  },

  async portfolio(address: string): Promise<PortfolioSummary> {
    // The wallet endpoints require an explicit network list. PerpsAI is
    // Solana only, so every balance and PnL query scopes to solana.
    const networks = "solana";

    const balancesPromise = cgFetch<WalletBalancesResponse>(
      `/onchain/wallets/${address}/balances`,
      { networks },
    );
    const pnlPromise = cgFetch<WalletPnlResponse>(
      `/onchain/wallets/${address}/pnl`,
      { networks },
    );

    const [balancesResult, pnlResult] = await Promise.allSettled([
      balancesPromise,
      pnlPromise,
    ]);

    if (balancesResult.status === "rejected") {
      throw balancesResult.reason;
    }

    const attributes = balancesResult.value.data.attributes;
    const balances = attributes.balances ?? [];

    let change24hUsd: number | null = null;
    for (const balance of balances) {
      const value = Number(balance.value_usd);
      const change = Number(balance.h24_price_change_percentage);
      if (!Number.isFinite(value) || !Number.isFinite(change)) continue;
      change24hUsd = (change24hUsd ?? 0) + (value * change) / 100;
    }

    const pnlAttributes =
      pnlResult.status === "fulfilled"
        ? pnlResult.value.data.attributes
        : null;

    return {
      balances,
      totalValueUsd: attributes.total_value_usd ?? null,
      change24hUsd,
      realizedPnlUsd: pnlAttributes?.total_realized_pnl_usd ?? null,
      unrealizedPnlUsd: pnlAttributes?.total_unrealized_pnl_usd ?? null,
    };
  },

  marketChartRange(coinId: string, days: number) {
    const to = Math.floor(Date.now() / 1000);
    const from = to - days * 86_400;
    return cgFetch<MarketChartResponse>(
      `/coins/${coinId}/market_chart/range`,
      { vs_currency: "usd", from, to },
    );
  },

  trending() {
    return cgFetch<TrendingResponse>("/search/trending");
  },
};
