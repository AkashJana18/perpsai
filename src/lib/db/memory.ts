import { randomUUID } from "node:crypto";
import type { DecisionEntry, DecisionInput, Storage, StoredStrategy } from "@/types/db";
import type { Strategy } from "@/types/strategy";

/**
 * In-memory storage fallback. Used when SUPABASE_URL is not configured so
 * the app still runs for demos and forks. Data does not survive restarts
 * and is not shared across serverless instances.
 */
export class MemoryStore implements Storage {
  private strategies: StoredStrategy[] = [];
  private decisions: DecisionEntry[] = [];

  async createStrategy(input: Strategy): Promise<StoredStrategy> {
    const stored: StoredStrategy = {
      ...input,
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      status: "paper",
    };
    this.strategies = [stored, ...this.strategies];
    return stored;
  }

  async listStrategies(): Promise<StoredStrategy[]> {
    return [...this.strategies];
  }

  async appendDecision(input: DecisionInput): Promise<void> {
    const entry: DecisionEntry = {
      ...input,
      id: randomUUID(),
      createdAt: new Date().toISOString(),
    };
    this.decisions = [entry, ...this.decisions].slice(0, 500);
  }

  async listDecisions(): Promise<DecisionEntry[]> {
    return [...this.decisions];
  }
}
