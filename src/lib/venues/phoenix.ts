/**
 * Phoenix perps client (judge venue). Read-only REST for the paper engine.
 * - Funding: GET /v1/funding/overview returns per-symbol series with
 *   fundingAmountPerUnit and markPrice. Percent per hour is
 *   (amount / markPrice) * 100. The fundingRate field is basis points per
 *   hour, so it falls back with rate / 100.
 * - Order book: GET /v1/view/orderbook/{symbol} returns bids and asks as
 *   [price, size] pairs.
 */

const PHOENIX_API =
  process.env.PHOENIX_API_URL ?? "https://perp-api.phoenix.trade";

interface PhoenixFundingPoint {
  timestamp: number;
  markPrice?: string;
  fundingAmountPerUnit?: string;
  fundingRate?: string;
}

interface PhoenixFundingSeries {
  symbol: string;
  points: PhoenixFundingPoint[];
}

export async function getFundingRatePercentPerHour(
  symbol: string,
): Promise<number | null> {
  try {
    const res = await fetch(`${PHOENIX_API}/v1/funding/overview`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      series?: PhoenixFundingSeries[];
    };
    const series = data.series?.find((item) => item.symbol === symbol);
    const last = series?.points?.at(-1);
    if (!last) return null;

    const amount = Number(last.fundingAmountPerUnit);
    const mark = Number(last.markPrice);
    if (Number.isFinite(amount) && Number.isFinite(mark) && mark > 0) {
      return (amount / mark) * 100;
    }

    const rate = Number(last.fundingRate);
    return Number.isFinite(rate) ? rate / 100 : null;
  } catch {
    return null;
  }
}

export interface PhoenixBook {
  spreadBps: number | null;
  depthUsd: number | null;
}

export async function getOrderBook(symbol: string): Promise<PhoenixBook> {
  try {
    const res = await fetch(`${PHOENIX_API}/v1/view/orderbook/${symbol}`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return { spreadBps: null, depthUsd: null };
    const data = (await res.json()) as {
      bids?: Array<[number, number]>;
      asks?: Array<[number, number]>;
    };
    const bids = data.bids ?? [];
    const asks = data.asks ?? [];

    const bestBid = bids[0]?.[0];
    const bestAsk = asks[0]?.[0];
    const spreadBps =
      bestBid && bestAsk && bestBid > 0
        ? ((bestAsk - bestBid) / bestBid) * 10_000
        : null;

    const depthUsd =
      bids.length + asks.length > 0
        ? [...bids.slice(0, 10), ...asks.slice(0, 10)].reduce(
            (sum, [price, size]) => sum + price * size,
            0,
          )
        : null;

    return { spreadBps, depthUsd };
  } catch {
    return { spreadBps: null, depthUsd: null };
  }
}
