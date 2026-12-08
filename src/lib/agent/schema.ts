import { z } from "zod";
import type {
  EntryGate,
  ExitRule,
  GateOperator,
  Strategy,
} from "@/types/strategy";

export const entryGateSchema = z.object({
  metric: z.string().min(1).max(80),
  operator: z.enum(["lt", "gt", "lte", "gte"]),
  value: z.coerce.number(),
  unit: z.string().max(20).nullable().optional(),
  sustainedSeconds: z.coerce.number().int().positive().max(86_400).nullable().optional(),
}).passthrough();

export const exitRuleSchema = z.object({
  kind: z.enum(["stop", "take", "time"]).optional(),
  value: z.coerce.number().nullable().optional(),
  unit: z.string().max(20).nullable().optional(),
  durationSeconds: z.coerce.number().int().positive().max(86_400).nullable().optional(),
}).passthrough();

export const strategySchema = z.object({
  market: z.string().min(1).max(80),
  kind: z.enum(["perp", "bet", "predict"]),
  direction: z.enum(["long", "short", "yes", "no"]),
  entryGates: z
    .union([z.array(entryGateSchema), entryGateSchema])
    .transform((value) => (Array.isArray(value) ? value : [value])),
  exitRules: z
    .union([z.array(exitRuleSchema), exitRuleSchema])
    .transform((value) => (Array.isArray(value) ? value : [value]))
    .default([]),
  risk: z.object({
    maxPositionUsd: z.coerce.number().positive().max(1_000_000),
    maxConcurrent: z.coerce.number().int().positive().max(20),
    leverage: z.coerce.number().positive().max(20).nullable().optional(),
  }).passthrough(),
}).passthrough();

export const extractionSchema = z.object({
  needsClarification: z.boolean(),
  questions: z.array(z.string().nullable()).max(5).default([]),
  strategy: strategySchema.nullable().default(null),
}).passthrough();

export interface Extraction {
  needsClarification: boolean;
  questions: string[];
  strategy: Strategy | null;
}

const OPERATORS = new Set<GateOperator>(["lt", "gt", "lte", "gte"]);

function normalizeGate(input: Record<string, unknown>): EntryGate | null {
  if (
    typeof input.metric !== "string" ||
    input.value === null ||
    input.value === undefined
  ) {
    return null;
  }
  const operator = input.operator as GateOperator;
  if (!OPERATORS.has(operator)) return null;
  const gate: EntryGate = {
    metric: input.metric,
    operator,
    value: Number(input.value),
  };
  if (typeof input.unit === "string" && input.unit) gate.unit = input.unit;
  if (typeof input.sustainedSeconds === "number") {
    gate.sustainedSeconds = input.sustainedSeconds;
  }
  return gate;
}

function normalizeExit(input: Record<string, unknown>): ExitRule | null {
  let kind = input.kind;
  let value = input.value;
  if (typeof kind !== "string") {
    const shorthand = (["stop", "take", "time"] as const).find(
      (key) => typeof input[key] === "number",
    );
    if (shorthand) {
      kind = shorthand;
      value = input[shorthand];
    }
  }
  if (
    typeof kind !== "string" ||
    !["stop", "take", "time"].includes(kind)
  ) {
    return null;
  }
  const rule: ExitRule = { kind: kind as ExitRule["kind"] };
  if (typeof value === "number") rule.value = value;
  if (typeof input.unit === "string" && input.unit) rule.unit = input.unit;
  if (typeof input.durationSeconds === "number") {
    rule.durationSeconds = input.durationSeconds;
  }
  return rule;
}

export function normalizeStrategy(input: unknown): Strategy | null {
  if (input === null || input === undefined) return null;
  const s = input as Record<string, unknown>;
  if (
    typeof s.market !== "string" ||
    typeof s.kind !== "string" ||
    typeof s.direction !== "string"
  ) {
    return null;
  }
  const gates = Array.isArray(s.entryGates)
    ? s.entryGates
        .map((gate) => normalizeGate(gate as Record<string, unknown>))
        .filter((gate): gate is EntryGate => gate !== null)
    : [];
  const exits = Array.isArray(s.exitRules)
    ? s.exitRules
        .map((exit) => normalizeExit(exit as Record<string, unknown>))
        .filter((exit): exit is ExitRule => exit !== null)
    : [];
  const risk = (s.risk ?? {}) as Record<string, unknown>;
  return {
    market: s.market,
    kind: s.kind as Strategy["kind"],
    direction: s.direction as Strategy["direction"],
    entryGates: gates,
    exitRules: exits,
    risk: {
      maxPositionUsd: Number(risk.maxPositionUsd ?? 200),
      maxConcurrent: Number(risk.maxConcurrent ?? 1),
      ...(typeof risk.leverage === "number"
        ? { leverage: risk.leverage }
        : {}),
    },
  };
}

export function normalizeExtraction(input: {
  needsClarification: unknown;
  questions: unknown;
  strategy: unknown;
}): Extraction {
  return {
    needsClarification: Boolean(input.needsClarification),
    questions: Array.isArray(input.questions)
      ? input.questions
          .filter((question): question is string => typeof question === "string")
          .slice(0, 5)
      : [],
    strategy: normalizeStrategy(input.strategy),
  };
}
