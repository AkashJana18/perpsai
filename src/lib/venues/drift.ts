/**
 * Drift Data API client for funding rates.
 * Endpoint shape per Drift's v2-teacher docs:
 * GET /fundingRates?marketName=SOL-PERP returns fundingRates[] with
 * fundingRate (1e9 precision) and oraclePriceTwap (1e6 precision).
 * Percent per hour = (fundingRate / 1e9) / (oraclePriceTwap / 1e6) * 100.
 */

const DRIFT_DATA_BASE =
  process.env.DRIFT_DATA_API_URL ?? "https://data.api.drift.trade";

interface DriftFundingEntry {
  marketName?: string;
  fundingRate?: string;
  oraclePriceTwap?: string;
  ts?: string | number;
}

export async function getFundingRatePercentPerHour(
  market: string,
): Promise<number | null> {
  try {
    const url = new URL("/fundingRates", DRIFT_DATA_BASE);
    url.searchParams.set("marketName", market);
    const res = await fetch(url, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      fundingRates?: DriftFundingEntry[];
    };
    const rates = data.fundingRates ?? [];
    if (rates.length === 0) return null;

    const latest = rates[0];
    const raw = Number(latest.fundingRate);
    const twap = Number(latest.oraclePriceTwap);
    if (!Number.isFinite(raw) || !Number.isFinite(twap) || twap === 0) {
      return null;
    }
    return (raw / 1e9 / (twap / 1e6)) * 100;
  } catch {
    return null;
  }
}
