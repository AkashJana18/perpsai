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
  type: string;
  attributes: {
    balance: string;
    token: {
      address: string;
      symbol: string;
      name: string;
      decimals: number;
      image_url: string | null;
    };
    balance_usd: string;
  };
}

export interface WalletBalancesResponse {
  data: WalletBalance[];
}

export interface WalletPnlResponse {
  data: {
    attributes: {
      pnl_24h_usd?: string;
      pnl_30d_usd?: string;
      total_value_usd?: string;
    };
  };
}

export interface PortfolioSummary {
  balances: WalletBalance[];
  pnl: {
    pnl_24h_usd: string | null;
    pnl_30d_usd: string | null;
    total_value_usd: string | null;
  };
}

export interface MarketChartPoint {
  timestamp: number;
  price: number;
}

export interface MarketChartResponse {
  data: {
    id: string;
    type: string;
    attributes: {
      prices: Array<[number, number]>;
      market_caps: Array<[number, number]>;
      total_volumes: Array<[number, number]>;
    };
  };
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
