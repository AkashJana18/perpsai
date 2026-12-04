export type MarketKind = "perp" | "bet" | "predict";
export type Direction = "long" | "short" | "yes" | "no";
export type GateOperator = "lt" | "gt" | "lte" | "gte";

export interface EntryGate {
  metric: string;
  operator: GateOperator;
  value: number;
  unit?: string;
  sustainedSeconds?: number;
}

export interface ExitRule {
  kind: "stop" | "take" | "time";
  value?: number;
  unit?: string;
  durationSeconds?: number;
}

export interface StrategyRisk {
  maxPositionUsd: number;
  maxConcurrent: number;
  leverage?: number;
}

export interface Strategy {
  market: string;
  kind: MarketKind;
  direction: Direction;
  entryGates: EntryGate[];
  exitRules: ExitRule[];
  risk: StrategyRisk;
}

export interface Extraction {
  needsClarification: boolean;
  questions: string[];
  strategy: Strategy | null;
}

export interface MarketRequest {
  question: string;
  durationDays: number;
}

export interface AgentReply extends Extraction {
  reply: string;
  source: "llm" | "fallback";
  marketRequest?: MarketRequest | null;
}

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface ChatRequest {
  messages: ChatMessage[];
}
