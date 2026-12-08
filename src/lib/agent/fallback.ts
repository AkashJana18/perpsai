import type { Extraction } from "@/lib/agent/schema";
import type {
  EntryGate,
  ExitRule,
  GateOperator,
  MarketKind,
  Strategy,
} from "@/types/strategy";

const MARKET_PATTERNS: Array<[RegExp, MarketKind]> = [
  [/\b(BET)\s+(.+?)(?=\s+(?:if|when|unless|stop|take|for|with|$))/i, "bet"],
  [/\b(predict(?:ion)?|pm-amm|YES|NO)\b.*?\b(.+?)(?=\s+(?:if|when|unless|stop|take|for|with|$))/i, "predict"],
  [/\b([A-Z]{2,10}-PERP)\b/i, "perp"],
  [/\b([A-Z]{2,10})\s+(?:PERP|perp)\b/i, "perp"],
];

const CLARIFY: Extraction = {
  needsClarification: true,
  strategy: null,
  questions: [
    "Which market should the bot trade? Try something like: long SOL-PERP if funding stays under 0.01% for an hour.",
  ],
};

function findMarket(message: string): { market: string; kind: MarketKind } | null {
  for (const [pattern, kind] of MARKET_PATTERNS) {
    const match = message.match(pattern);
    if (match) {
      const market =
        kind === "perp"
          ? match[1].toUpperCase().includes("PERP")
            ? match[1].toUpperCase()
            : `${match[1].toUpperCase()}-PERP`
          : match[2].trim();
      return { market, kind };
    }
  }
  return null;
}

function findDirection(message: string, kind: MarketKind): Strategy["direction"] {
  if (kind !== "perp") {
    return /\bNO\b/i.test(message) ? "no" : "yes";
  }
  return /\bshort\b/i.test(message) ? "short" : "long";
}

function findOperator(message: string, metricText: string): GateOperator {
  const snippet = message.match(new RegExp(metricText + `[^\\d]*?(below|under|less than|above|over|more than|at most|at least|>=|<=|<|>)`, "i"))?.[1] ?? "";
  if (/above|over|more than|at least|>=|>/.test(snippet)) return "gt";
  if (/below|under|less than|at most|<=|</.test(snippet)) return "lt";
  return "lt";
}

function findGates(message: string): { gates: EntryGate[]; exits: ExitRule[] } {
  const gates: EntryGate[] = [];
  const exits: ExitRule[] = [];

  const funding = message.match(/funding[^\d]*?(below|under|above|over|less than|more than|<|>|<=|>=)?\s*([\d.]+)\s*(?:%|percent)/i);
  if (funding) {
    const operator = funding[1]
      ? findOperator(message, "funding")
      : "lt";
    gates.push({
      metric: "funding_rate_percent",
      operator,
      value: Number(funding[2]),
      unit: "percent",
      sustainedSeconds: findSustain(message),
    });
  }

  const volume = message.match(/volume[^\d$]*?(below|under|above|over|less than|more than|<|>|<=|>=)?\s*\$?\s*([\d.]+)\s*([BMK])?\b/i);
  if (volume) {
    const raw = Number(volume[2]);
    const mult = volume[3] === "B" ? 1_000_000_000 : volume[3] === "M" ? 1_000_000 : volume[3] === "K" ? 1_000 : 1;
    gates.push({
      metric: "volume_24h_usd",
      operator: volume[1] ? findOperator(message, "volume") : "gt",
      value: raw * mult,
      unit: "usd",
    });
  }

  const implied = message.match(/(?:implied|odds)[^\d]*?(below|under|above|over|less than|more than|<|>|<=|>=)?\s*([\d.]+)\s*(?:%|percent)/i);
  if (implied) {
    gates.push({
      metric: "implied_probability_percent",
      operator: implied[1] ? findOperator(message, "implied|odds") : "gt",
      value: Number(implied[2]),
      unit: "percent",
    });
  }

  const spread = message.match(/spread[^\d]*?(below|under|above|over|less than|more than|<|>|<=|>=)?\s*([\d.]+)\s*bps?/i);
  if (spread) {
    gates.push({
      metric: "spread_bps",
      operator: spread[1] ? findOperator(message, "spread") : "lt",
      value: Number(spread[2]),
      unit: "bps",
    });
  }

  const depth = message.match(/depth[^\d$]*?\$?\s*([\d.]+)\s*([KMB])?\b/i);
  if (depth) {
    const raw = Number(depth[1]);
    const mult =
      depth[2] === "B"
        ? 1_000_000_000
        : depth[2] === "M"
          ? 1_000_000
          : depth[2] === "K"
            ? 1_000
            : 1;
    gates.push({
      metric: "depth_usd",
      operator: findOperator(message, "depth"),
      value: raw * mult,
      unit: "usd",
    });
  }

  const stop = message.match(/stop[^\d-]*?(-?[\d.]+)\s*(?:%|percent)/i);
  if (stop) {
    exits.push({
      kind: "stop",
      value: -Math.abs(Number(stop[1])),
      unit: "percent",
    });
  }

  const take = message.match(/take(?:\s*profit)?[^\d+]*?(\+?[\d.]+)\s*(?:%|percent)/i);
  if (take) {
    exits.push({
      kind: "take",
      value: Number(take[1]),
      unit: "percent",
    });
  }

  return { gates, exits };
}

function findSustain(message: string): number | undefined {
  const match = message.match(/(?:for|sustain(?:ed)?)[^\d]*?(\d+)\s*(min(?:ute)?s?|hours?|hrs?)/i);
  if (!match) return undefined;
  const value = Number(match[1]);
  return /hours?|hrs?/i.test(match[2]) ? value * 3600 : value * 60;
}

export function extractFallback(message: string): Extraction {
  const market = findMarket(message);
  if (!market) return CLARIFY;

  const { gates, exits } = findGates(message);
  if (gates.length === 0) {
    return {
      needsClarification: true,
      strategy: null,
      questions: [
        `What entry condition should gate ${market.market}? Try something like: funding under 0.01% or volume above $100M.`,
      ],
    };
  }

  const strategy: Strategy = {
    market: market.market,
    kind: market.kind,
    direction: findDirection(message, market.kind),
    entryGates: gates,
    exitRules: exits,
    risk: { maxPositionUsd: 200, maxConcurrent: 1 },
  };

  return { needsClarification: false, questions: [], strategy };
}
