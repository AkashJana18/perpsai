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
    const [balances, pnl] = await Promise.all([
      cgFetch<WalletBalancesResponse>(`/onchain/wallets/${address}/balances`),
      cgFetch<WalletPnlResponse>(`/onchain/wallets/${address}/pnl`),
    ]);
    return {
      balances: balances.data,
      pnl: {
        pnl_24h_usd: pnl.data.attributes.pnl_24h_usd ?? null,
        pnl_30d_usd: pnl.data.attributes.pnl_30d_usd ?? null,
        total_value_usd: pnl.data.attributes.total_value_usd ?? null,
      },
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
