import { completeChat, LlmError } from "@/lib/llm/provider";
import { extractionSchema, type Extraction } from "@/lib/agent/schema";
import { extractFallback } from "@/lib/agent/fallback";
import type { Strategy } from "@/types/strategy";

const SYSTEM_PROMPT = `You are the strategy parser for PerpsAI, an AI trading copilot for Solana perpetuals and prediction markets.

Turn a trader's message into a structured bot strategy. If anything essential is missing (market, direction, or entry conditions), set needsClarification to true and ask at most 3 specific questions.

Strategy fields:
- market: string, for example "SOL-PERP", "BTC-PERP", or "Will SOL top $100 by March 2027".
- kind: "perp" for Phoenix perpetuals, "bet" for binary prediction market tokens, "predict" for pm-AMM prediction markets.
- direction: "long" or "short" for perps, "yes" or "no" for prediction markets.
- entryGates: conditions that must all hold to enter. Each has:
  metric: a short snake_case metric name, for example "funding_rate_percent", "spread_bps", "depth_usd", "volume_24h_usd", "implied_probability_percent", "price_usd".
  operator: "lt", "gt", "lte", or "gte".
  value: a number in the unit named.
  unit: optional, for example "percent", "usd".
  sustainedSeconds: optional, when the condition must hold for some time.
- exitRules: "stop" with a negative value, "take" with a positive value, or "time" with durationSeconds.
- risk: maxPositionUsd (default 200), maxConcurrent (default 1), leverage optional.

Respond with JSON only, matching this shape:
{"needsClarification": boolean, "questions": string[], "strategy": {...} | null}

Never invent numbers the trader did not give. This is not financial advice; you are a parser.`;

export async function extractStrategy(
  userMessage: string,
): Promise<{ result: Extraction; source: "llm" | "fallback" }> {
  try {
    const raw = await completeChat(
      [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userMessage },
      ],
      { json: true },
    );
    const result = extractionSchema.parse(JSON.parse(raw));
    return { result, source: "llm" };
  } catch (err) {
    if (
      err instanceof LlmError &&
      !err.message.includes("no llm provider key")
    ) {
      throw err;
    }
    return { result: extractFallback(userMessage), source: "fallback" };
  }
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
