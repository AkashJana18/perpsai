import { NextResponse } from "next/server";
import { getStorage } from "@/lib/db/store";
import { sendTelegram } from "@/lib/alerts/telegram";
import { decide } from "@/lib/paper/engine";
import { getSnapshot } from "@/lib/paper/snapshots";

async function tick() {
  try {
    const storage = getStorage();
    const strategies = await storage.listStrategies();
    const made: Array<{
      market: string;
      action: string;
      size: string;
      gate: string;
      source: string;
    }> = [];

    for (const strategy of strategies) {
      if (strategy.status !== "paper") continue;

      const snapshot = await getSnapshot(strategy);
      const position = await storage.getPosition(strategy.id);
      const decision = decide(strategy, snapshot, position);

      if (decision.action === "ENTER") {
        await storage.setPosition({
          strategyId: strategy.id,
          direction: strategy.direction,
          entryPrice: snapshot.price,
          sizeUsd: strategy.risk.maxPositionUsd,
          openedAt: new Date().toISOString(),
        });
      } else if (decision.action === "EXIT") {
        await storage.clearPosition(strategy.id);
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
      alertsSent = await sendTelegram(`PerpsAI paper tick\n${lines.join("\n")}`);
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

/**
 * Manual tick from the terminal UI.
 */
export async function POST() {
  return tick();
}

/**
 * Scheduled tick. Vercel Cron sends GET with an Authorization bearer token
 * when CRON_SECRET is set. External schedulers can use the same endpoint.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret) {
    const header = request.headers.get("authorization");
    if (header !== `Bearer ${secret}`) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
  }
  return tick();
}
