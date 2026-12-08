import { completeChat, LlmError } from "@/lib/llm/provider";
import { z } from "zod";
import {
  extractionSchema,
  normalizeExtraction,
  type Extraction,
} from "@/lib/agent/schema";
import { extractFallback } from "@/lib/agent/fallback";
import type { Strategy } from "@/types/strategy";

const SYSTEM_PROMPT = `You are the strategy parser for PerpsAI, an AI trading copilot for Solana perpetuals and prediction markets.

Turn a trader's message into a structured bot strategy. If anything essential is missing (market, direction, or entry conditions), set needsClarification to true and ask at most 3 specific questions.

Strategy fields:
- market: string, for example "SOL-PERP", "BTC-PERP", or "Will SOL top $100 by March 2027".
- kind: "perp" for Phoenix perpetuals, "bet" for binary prediction market tokens, "predict" for pm-AMM prediction markets.
- direction: "long" or "short" for perps, "yes" or "no" for prediction markets.
- entryGates: an ARRAY of gate objects, even when there is only one. Each has:
  metric: a short snake_case metric name, for example "funding_rate_percent", "spread_bps", "depth_usd", "volume_24h_usd", "implied_probability_percent", "price_usd".
  operator: "lt", "gt", "lte", or "gte".
  value: a number in the unit named.
  unit: optional, for example "percent", "usd", "bps".
  sustainedSeconds: optional, when the condition must hold for some time.
- exitRules: an ARRAY of rule objects, empty array when none. Each rule:
  "stop" with a negative value, "take" with a positive value, or "time" with durationSeconds.
- risk: maxPositionUsd (default 200), maxConcurrent (default 1), leverage optional.

Respond with JSON only, matching this shape. entryGates and exitRules must be arrays, even with one item:
{"needsClarification": boolean, "questions": string[], "strategy": {"market": "...", "kind": "...", "direction": "...", "entryGates": [{...}], "exitRules": [{...}], "risk": {...}} | null}

Never invent numbers the trader did not give. This is not financial advice; you are a parser.`;

export async function extractStrategy(
  userMessage: string,
): Promise<{ result: Extraction; source: "llm" | "fallback" }> {
  let raw: string;
  try {
    raw = await completeChat(
      [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userMessage },
      ],
      { json: true },
    );
  } catch (err) {
    if (
      err instanceof LlmError &&
      !err.message.includes("no llm provider key")
    ) {
      throw err;
    }
    return { result: extractFallback(userMessage), source: "fallback" };
  }

  try {
    const parsed = extractionSchema.parse(parseJsonLoose(raw));
    const result = normalizeExtraction(parsed);
    return { result, source: "llm" };
  } catch (err) {
    if (process.env.AGENT_DEBUG) {
      console.error("[extract-debug] raw:", raw.slice(0, 600));
    }
    if (err instanceof z.ZodError) {
      console.error("[extract-debug] zod:", err.issues.slice(0, 3));
    } else {
      console.error("[extract-debug] other:", err);
    }
    return { result: extractFallback(userMessage), source: "fallback" };
  }
}

/**
 * Tolerates markdown fences and surrounding prose around the JSON object.
 */
function parseJsonLoose(raw: string): unknown {
  const trimmed = raw.trim();
  let candidate = trimmed;
  const fence = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fence) {
    candidate = fence[1].trim();
  }
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    return JSON.parse(trimmed);
  }
  return JSON.parse(candidate.slice(start, end + 1));
}

export function summarizeStrategy(strategy: Strategy): string {
  const gates = strategy.entryGates
    .map((gate) => {
      const parts = [
        gate.metric.replaceAll("_", " "),
        gate.operator,
        String(gate.value),
      ];
      if (gate.unit) parts.push(gate.unit);
      if (gate.sustainedSeconds) {
        parts.push(`sustained ${gate.sustainedSeconds}s`);
      }
      return parts.join(" ");
    })
    .join(", ");
  const exits = strategy.exitRules
    .map((rule) => {
      if (rule.kind === "time" && rule.durationSeconds) {
        return `close after ${rule.durationSeconds}s`;
      }
      if (rule.value !== undefined) {
        const label = rule.kind === "stop" ? "stop" : "take";
        const unit = rule.unit ?? "percent";
        return `${label} ${rule.value} ${unit}`;
      }
      return rule.kind;
    })
    .join(", ");
  return [
    `${strategy.direction.toUpperCase()} ${strategy.market}`,
    `entry when ${gates}`,
    exits ? `exit ${exits}` : "",
    `risk ${strategy.risk.maxPositionUsd} usd, ${strategy.risk.maxConcurrent} concurrent`,
  ]
    .filter(Boolean)
    .join(". ");
}
