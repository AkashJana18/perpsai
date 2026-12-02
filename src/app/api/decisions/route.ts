import { NextResponse } from "next/server";
import { getStorage } from "@/lib/db/store";
import type { DecisionInput } from "@/types/db";

const ACTIONS = new Set(["ENTER", "EXIT", "WATCH", "AVOID"]);

export async function GET() {
  try {
    const storage = getStorage();
    const decisions = await storage.listDecisions();
    return NextResponse.json({ decisions });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "internal error" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  let body: DecisionInput;
  try {
    body = (await request.json()) as DecisionInput;
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }

  if (!body.market || !body.size || !body.gate) {
    return NextResponse.json(
      { error: "market, size, and gate are required" },
      { status: 400 },
    );
  }
  if (!ACTIONS.has(body.action)) {
    return NextResponse.json(
      { error: "action must be ENTER, EXIT, WATCH, or AVOID" },
      { status: 400 },
    );
  }

  try {
    const storage = getStorage();
    await storage.appendDecision({
      market: body.market,
      action: body.action,
      size: body.size,
      gate: body.gate,
      strategyId: body.strategyId ?? null,
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "internal error" },
      { status: 500 },
    );
  }
}
