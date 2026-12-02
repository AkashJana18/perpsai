import { z } from "zod";

export const entryGateSchema = z.object({
  metric: z.string().min(1).max(80),
  operator: z.enum(["lt", "gt", "lte", "gte"]),
  value: z.number(),
  unit: z.string().max(20).optional(),
  sustainedSeconds: z.number().int().positive().max(86_400).optional(),
});

export const exitRuleSchema = z.object({
  kind: z.enum(["stop", "take", "time"]),
  value: z.number().optional(),
  unit: z.string().max(20).optional(),
  durationSeconds: z.number().int().positive().max(86_400).optional(),
});

export const strategySchema = z.object({
  market: z.string().min(1).max(80),
  kind: z.enum(["perp", "bet", "predict"]),
  direction: z.enum(["long", "short", "yes", "no"]),
  entryGates: z.array(entryGateSchema).min(1).max(10),
  exitRules: z.array(exitRuleSchema).max(10),
  risk: z.object({
    maxPositionUsd: z.number().positive().max(1_000_000),
    maxConcurrent: z.number().int().positive().max(20),
    leverage: z.number().positive().max(20).optional(),
  }),
});

export const extractionSchema = z.object({
  needsClarification: z.boolean(),
  questions: z.array(z.string()).max(5).default([]),
  strategy: strategySchema.nullable().default(null),
});

export type Extraction = z.infer<typeof extractionSchema>;
