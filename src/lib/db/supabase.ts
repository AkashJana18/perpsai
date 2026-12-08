import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type {
  DecisionEntry,
  DecisionInput,
  PaperPosition,
  Storage,
  StoredStrategy,
} from "@/types/db";
import type { Strategy } from "@/types/strategy";

interface StrategyRow {
  id: string;
  created_at: string;
  market: string;
  kind: string;
  direction: string;
  entry_gates: unknown;
  exit_rules: unknown;
  risk: unknown;
  status: string;
  wallet: string | null;
}

interface DecisionRow {
  id: number;
  created_at: string;
  strategy_id: string | null;
  market: string;
  action: string;
  size: string;
  gate: string;
}

interface PositionRow {
  strategy_id: string;
  direction: string;
  entry_price: number | string;
  size_usd: number | string;
  opened_at: string;
}

export class SupabaseStore implements Storage {
  private client: SupabaseClient;

  constructor(url: string, anonKey: string) {
    this.client = createClient(url, anonKey);
  }

  async createStrategy(input: Strategy): Promise<StoredStrategy> {
    const { data, error } = await this.client
      .from("strategies")
      .insert({
        market: input.market,
        kind: input.kind,
        direction: input.direction,
        entry_gates: input.entryGates,
        exit_rules: input.exitRules,
        risk: input.risk,
        status: "paper",
      })
      .select()
      .single();

    if (error) throw new Error(`create strategy failed: ${error.message}`);

    const row = data as unknown as StrategyRow;
    return {
      id: row.id,
      createdAt: row.created_at,
      market: row.market,
      kind: input.kind,
      direction: input.direction,
      entryGates: input.entryGates,
      exitRules: input.exitRules,
      risk: input.risk,
      status: "paper",
      wallet: row.wallet,
    };
  }

  async listStrategies(): Promise<StoredStrategy[]> {
    const { data, error } = await this.client
      .from("strategies")
      .select()
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) throw new Error(`list strategies failed: ${error.message}`);

    return ((data ?? []) as unknown as StrategyRow[]).map((row) => ({
      id: row.id,
      createdAt: row.created_at,
      market: row.market,
      kind: row.kind as StoredStrategy["kind"],
      direction: row.direction as StoredStrategy["direction"],
      entryGates: row.entry_gates as StoredStrategy["entryGates"],
      exitRules: row.exit_rules as StoredStrategy["exitRules"],
      risk: row.risk as StoredStrategy["risk"],
      status: (row.status === "live" ? "live" : "paper") as StoredStrategy["status"],
      wallet: row.wallet,
    }));
  }

  async appendDecision(input: DecisionInput): Promise<void> {
    const { error } = await this.client.from("decisions").insert({
      strategy_id: input.strategyId ?? null,
      market: input.market,
      action: input.action,
      size: input.size,
      gate: input.gate,
    });

    if (error) throw new Error(`append decision failed: ${error.message}`);
  }

  async listDecisions(): Promise<DecisionEntry[]> {
    const { data, error } = await this.client
      .from("decisions")
      .select()
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) throw new Error(`list decisions failed: ${error.message}`);

    return ((data ?? []) as unknown as DecisionRow[]).map((row) => ({
      id: String(row.id),
      createdAt: row.created_at,
      strategyId: row.strategy_id,
      market: row.market,
      action: row.action as DecisionEntry["action"],
      size: row.size,
      gate: row.gate,
    }));
  }

  async getPosition(strategyId: string): Promise<PaperPosition | null> {
    const { data, error } = await this.client
      .from("paper_positions")
      .select()
      .eq("strategy_id", strategyId)
      .maybeSingle();

    if (error) throw new Error(`get position failed: ${error.message}`);
    if (!data) return null;

    const row = data as unknown as PositionRow;
    return {
      strategyId: row.strategy_id,
      direction: row.direction as PaperPosition["direction"],
      entryPrice: Number(row.entry_price),
      sizeUsd: Number(row.size_usd),
      openedAt: row.opened_at,
    };
  }

  async setPosition(position: PaperPosition): Promise<void> {
    const { error } = await this.client.from("paper_positions").upsert({
      strategy_id: position.strategyId,
      direction: position.direction,
      entry_price: position.entryPrice,
      size_usd: position.sizeUsd,
      opened_at: position.openedAt,
    });

    if (error) throw new Error(`set position failed: ${error.message}`);
  }

  async clearPosition(strategyId: string): Promise<void> {
    const { error } = await this.client
      .from("paper_positions")
      .delete()
      .eq("strategy_id", strategyId);

    if (error) throw new Error(`clear position failed: ${error.message}`);
  }
}
