import { NextResponse } from "next/server";
import { coingecko, MarketDataError } from "@/lib/marketdata/coingecko";
import type { ApiOperation, ApiRequest } from "@/types/market";

function dispatch(
  op: ApiOperation,
  args: Record<string, string | number>,
): Promise<unknown> {
  switch (op) {
    case "token-price": {
      const network = String(args.network ?? "solana");
      const addresses = String(args.addresses ?? "")
        .split(",")
        .filter(Boolean);
      if (addresses.length === 0) {
        throw new MarketDataError("addresses required");
      }
      return coingecko.tokenPrice(network, addresses);
    }
    case "portfolio": {
      const address = String(args.address ?? "");
      if (!address) {
        throw new MarketDataError("address required");
      }
      return coingecko.portfolio(address);
    }
    case "market-chart": {
      const coinId = String(args.coinId ?? "");
      const days = Number(args.days ?? 30);
      if (!coinId) {
        throw new MarketDataError("coinId required");
      }
      const clamped = Math.min(Math.max(days, 1), 365);
      return coingecko.marketChartRange(coinId, clamped);
    }
    case "trending":
      return coingecko.trending();
    default:
      throw new MarketDataError(`unknown operation: ${String(op)}`);
  }
}

export async function POST(request: Request) {
  let body: ApiRequest;
  try {
    body = (await request.json()) as ApiRequest;
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }

  try {
    const data = await dispatch(body.op, body.args);
    return NextResponse.json(data);
  } catch (err) {
    if (err instanceof MarketDataError) {
      return NextResponse.json({ error: err.message }, { status: 502 });
    }
    return NextResponse.json({ error: "internal error" }, { status: 500 });
  }
}
