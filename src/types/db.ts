import type { Strategy } from "@/types/strategy";

export interface StoredStrategy extends Strategy {
  id: string;
  createdAt: string;
  status: "paper" | "live";
  wallet?: string | null;
}

export type DecisionAction = "ENTER" | "EXIT" | "WATCH" | "AVOID";

export interface DecisionInput {
  market: string;
  action: DecisionAction;
  size: string;
  gate: string;
  strategyId?: string | null;
}

export interface DecisionEntry extends DecisionInput {
  id: string;
  createdAt: string;
}

export interface Storage {
  createStrategy(input: Strategy): Promise<StoredStrategy>;
  listStrategies(): Promise<StoredStrategy[]>;
  appendDecision(input: DecisionInput): Promise<void>;
  listDecisions(): Promise<DecisionEntry[]>;
}
