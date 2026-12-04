import type { MarketRequest } from "@/types/strategy";

const CREATE_INTENT =
  /(?:create|make|open|launch|start)\s+(?:a\s+)?(?:prediction\s+)?market/i;

/**
 * Detects a request to create a prediction market on the pm-AMM. Kept
 * separate from strategy extraction: market creation is an action, not a
 * trading strategy.
 */
export function detectMarketRequest(message: string): MarketRequest | null {
  if (!CREATE_INTENT.test(message)) return null;

  const question = message
    .replace(CREATE_INTENT, "")
    .replace(/^(?:for|about|on|:|,|\s)+/i, "")
    .trim()
    .replace(/[.?!]+$/, "");

  if (question.length < 8) return null;

  const days = message.match(/(\d+)\s*days?/i)?.[1];

  return {
    question: question.slice(0, 64),
    durationDays: Math.min(Math.max(Number(days ?? 7), 1), 30),
  };
}
