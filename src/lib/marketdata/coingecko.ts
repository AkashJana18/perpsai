import type {
  MarketChartResponse,
  PortfolioSummary,
  TokenPriceResponse,
  TrendingResponse,
  WalletBalancesResponse,
  WalletPnlResponse,
} from "@/types/market";

const BASE = "https://pro-api.coingecko.com/api/v3";

export class MarketDataError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MarketDataError";
  }
}

async function cgFetch<T>(
  path: string,
  params?: Record<string, string | number>,
): Promise<T> {
  const key = process.env.COINGECKO_API_KEY;
  if (!key) {
    throw new MarketDataError("COINGECKO_API_KEY is not set");
  }
  const url = new URL(path, BASE);
  for (const [name, value] of Object.entries(params ?? {})) {
    url.searchParams.set(name, String(value));
  }
  const res = await fetch(url, {
    headers: { "x-cg-pro-api-key": key },
    next: { revalidate: 60 },
  });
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
