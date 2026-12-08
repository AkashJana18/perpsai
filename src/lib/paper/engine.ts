import type { Direction, Strategy } from "@/types/strategy";
import type { DecisionAction } from "@/types/db";

export interface MarketSnapshot {
  market: string;
  price: number;
  fundingRatePercent: number | null;
  volume24hUsd: number | null;
  impliedProbabilityPercent: number | null;
  spreadBps: number | null;
  depthUsd: number | null;
  source: "live" | "demo";
}

export interface GateEvaluation {
  metric: string;
  operator: string;
  value: number;
  metricValue: number | null;
  passed: boolean;
}

export interface PaperDecision {
  action: DecisionAction;
  size: string;
  gate: string;
}

export interface PositionState {
  entryPrice: number;
  direction: Direction;
  sizeUsd: number;
}

const KNOWN_METRICS = new Set([
  "funding_rate_percent",
  "volume_24h_usd",
  "implied_probability_percent",
  "price_usd",
  "spread_bps",
  "depth_usd",
]);

export function metricValueFor(
  metric: string,
  snapshot: MarketSnapshot,
): number | null {
  if (!KNOWN_METRICS.has(metric)) return null;
  switch (metric) {
    case "funding_rate_percent":
      return snapshot.fundingRatePercent;
    case "volume_24h_usd":
      return snapshot.volume24hUsd;
    case "implied_probability_percent":
      return snapshot.impliedProbabilityPercent;
    case "price_usd":
      return snapshot.price;
    case "spread_bps":
      return snapshot.spreadBps;
    case "depth_usd":
      return snapshot.depthUsd;
    default:
      return null;
  }
}

export function compare(
  metricValue: number,
  operator: Strategy["entryGates"][number]["operator"],
  target: number,
): boolean {
  switch (operator) {
    case "lt":
      return metricValue < target;
    case "gt":
      return metricValue > target;
    case "lte":
      return metricValue <= target;
    case "gte":
      return metricValue >= target;
  }
}

export function evaluateGates(
  strategy: Strategy,
  snapshot: MarketSnapshot,
): GateEvaluation[] {
  return strategy.entryGates.map((gate) => {
    const metricValue = metricValueFor(gate.metric, snapshot);
    return {
      metric: gate.metric,
      operator: gate.operator,
      value: gate.value,
      metricValue,
      passed: metricValue !== null && compare(metricValue, gate.operator, gate.value),
    };
  });
}

export function formatGate(gate: Strategy["entryGates"][number]): string {
  const parts = [gate.metric.replaceAll("_", " "), gate.operator, String(gate.value)];
  if (gate.unit) parts.push(gate.unit);
  return parts.join(" ");
}

function formatMetricValue(metric: string, value: number): string {
  if (metric === "volume_24h_usd" || metric === "depth_usd") {
    return `$${new Intl.NumberFormat("en-US", {
      notation: "compact",
      maximumFractionDigits: 2,
    }).format(value)}`;
  }
  if (metric === "funding_rate_percent") {
    return `${Number(value.toPrecision(3))}%`;
  }
  if (metric === "spread_bps") {
    return `${Number(value.toFixed(2))} bps`;
  }
  if (metric === "implied_probability_percent") {
    return `${Number(value.toFixed(1))}%`;
  }
  if (metric === "price_usd") {
    return `$${value.toLocaleString("en-US", {
      maximumFractionDigits: 2,
    })}`;
  }
  return String(value);
}

export function formatGateEvaluation(evaluation: GateEvaluation): string {
  const label = evaluation.metric
    .replace(/_(percent|usd|bps)$/, "")
    .replaceAll("_", " ");

  if (evaluation.metricValue === null) {
    return `${label} data unavailable`;
  }
  return `${label} ${formatMetricValue(evaluation.metric, evaluation.metricValue)} ${evaluation.operator} ${formatMetricValue(evaluation.metric, evaluation.value)}`;
}

export function pnlPercent(position: PositionState, price: number): number {
  const raw = (price / position.entryPrice - 1) * 100;
  return position.direction === "short" ? -raw : raw;
}

export function positionSize(strategy: Strategy): string {
  const leverage = strategy.risk.leverage && strategy.risk.leverage > 1
    ? `${strategy.risk.leverage}x`
    : "1x";
  return `${leverage} $${strategy.risk.maxPositionUsd} ${strategy.direction}`;
}

export function decide(
  strategy: Strategy,
  snapshot: MarketSnapshot,
  position: PositionState | null,
): PaperDecision {
  if (position) {
    const currentPnl = pnlPercent(position, snapshot.price);

    const stop = strategy.exitRules.find((rule) => rule.kind === "stop");
    if (stop && stop.value !== undefined && currentPnl <= stop.value) {
      return {
        action: "EXIT",
        size: positionSize(strategy),
        gate: `stop ${stop.value}${stop.unit === "percent" ? "%" : ""} hit, pnl ${currentPnl.toFixed(1)}%`,
      };
    }

    const take = strategy.exitRules.find((rule) => rule.kind === "take");
    if (take && take.value !== undefined && currentPnl >= take.value) {
      return {
        action: "EXIT",
        size: positionSize(strategy),
        gate: `take ${take.value}${take.unit === "percent" ? "%" : ""} hit, pnl ${currentPnl.toFixed(1)}%`,
      };
    }
  }

  const evaluations = evaluateGates(strategy, snapshot);
  const failed = evaluations.find((evaluation) => !evaluation.passed);

  if (!failed) {
    if (position) {
      return {
        action: "WATCH",
        size: positionSize(strategy),
        gate: `all gates hold, position open at $${position.entryPrice}`,
      };
    }
    return {
      action: "ENTER",
      size: positionSize(strategy),
      gate: evaluations
        .map((evaluation) => formatGateEvaluation(evaluation))
        .join(", "),
    };
  }

  return {
    action: "WATCH",
    size: position ? positionSize(strategy) : "paper only",
    gate: `gate waiting: ${formatGateEvaluation(failed)}`,
  };
}
