import { NextResponse } from "next/server";
import { getStorage } from "@/lib/db/store";
import { sendTelegram } from "@/lib/alerts/telegram";
import { decide, type PositionState } from "@/lib/paper/engine";
import { getSnapshot } from "@/lib/paper/snapshots";

/**
 * In-memory paper positions. Resets on restart, which is fine for the
 * hackathon paper engine. Move to storage before mainnet live trading.
 */
const positions = new Map<string, PositionState>();

export async function POST() {
  try {
    const storage = getStorage();
    const strategies = await storage.listStrategies();
    const made: Array<{ market: string; action: string; size: string; gate: string; source: string }> = [];

    for (const strategy of strategies) {
      if (strategy.status !== "paper") continue;

      const snapshot = await getSnapshot(strategy);
      const position = positions.get(strategy.id) ?? null;
      const decision = decide(strategy, snapshot, position);

      if (decision.action === "ENTER") {
        positions.set(strategy.id, {
          entryPrice: snapshot.price,
          direction: strategy.direction,
          sizeUsd: strategy.risk.maxPositionUsd,
        });
      } else if (decision.action === "EXIT") {
        positions.delete(strategy.id);
      }

      await storage.appendDecision({
        strategyId: strategy.id,
        market: strategy.market,
        action: decision.action,
        size: decision.size,
        gate: decision.gate,
      });

      made.push({
        market: strategy.market,
        action: decision.action,
        size: decision.size,
        gate: decision.gate,
        source: snapshot.source,
      });
    }

    const actions = made.filter(
      (decision) => decision.action === "ENTER" || decision.action === "EXIT",
    );
    let alertsSent = false;
    if (actions.length > 0) {
      const lines = actions.map(
        (decision) =>
          `${decision.action} ${decision.market} (${decision.size}): ${decision.gate}`,
      );
      alertsSent = await sendTelegram(
        `PerpsAI paper tick\n${lines.join("\n")}`,
      );
    }

    return NextResponse.json({
      ticked: made.length,
      decisions: made,
      alertsSent,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "internal error" },
      { status: 500 },
    );
  }
}
