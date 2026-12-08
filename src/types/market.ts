export interface TokenPriceResponse {
  data: {
    type: string;
    attributes: {
      token_prices: Record<string, string>;
      h24_price_change_percentage?: Record<string, string>;
    };
  };
}

export interface WalletBalance {
  network: string;
  address: string;
  token_type: string;
  name: string;
  symbol: string;
  decimals: number;
  coingecko_coin_id: string | null;
  balance_raw: string;
  balance: string | null;
  price_usd: string | null;
  value_usd: string | null;
  h24_price_change_percentage: string | null;
  total_reserve_in_usd: string | null;
}

export interface WalletBalancesResponse {
  data: {
    id: string;
    type: string;
    attributes: {
      wallet_address: string;
      total_value_usd: string;
      total_holdings: number;
      networks: Array<{
        network: string;
        value_usd: string;
        holdings: number;
        last_updated_at: string;
      }>;
      balances: WalletBalance[];
    };
  };
}

export interface WalletPnlResponse {
  data: {
    id: string;
    type: string;
    attributes: {
      wallet_address: string;
      total_realized_pnl_usd: string;
      total_unrealized_pnl_usd: string;
      total_tokens: number;
    };
  };
}

export interface PortfolioSummary {
  balances: WalletBalance[];
  totalValueUsd: string | null;
  change24hUsd: number | null;
  realizedPnlUsd: string | null;
  unrealizedPnlUsd: string | null;
}

export interface MarketChartPoint {
  timestamp: number;
  price: number;
}

export interface MarketChartResponse {
  prices: Array<[number, number]>;
  market_caps: Array<[number, number]>;
  total_volumes: Array<[number, number]>;
}

export interface TrendingCoin {
  item: {
    id: string;
    name: string;
    symbol: string;
    market_cap_rank: number;
    thumb: string;
    small: string;
  };
}

export interface TrendingResponse {
  coins: TrendingCoin[];
}

export type ApiOperation =
  | "token-price"
  | "portfolio"
  | "market-chart"
  | "trending";

export interface ApiRequest {
  op: ApiOperation;
  args: Record<string, string | number>;
}

export interface ApiErrorBody {
  error: string;
}
