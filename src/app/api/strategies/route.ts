import { NextResponse } from "next/server";
import { strategySchema, normalizeStrategy } from "@/lib/agent/schema";
import { getStorage } from "@/lib/db/store";

export async function GET() {
  try {
    const storage = getStorage();
    const strategies = await storage.listStrategies();
    return NextResponse.json({ strategies });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "internal error" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  let body: { strategy: unknown };
  try {
    body = (await request.json()) as { strategy: unknown };
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }

  const parsed = strategySchema.safeParse(body.strategy);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid strategy", details: parsed.error.issues },
      { status: 400 },
    );
  }

  try {
    const storage = getStorage();
    const normalized = normalizeStrategy(parsed.data);
    if (!normalized || normalized.entryGates.length === 0) {
      return NextResponse.json(
        { error: "strategy must include at least one valid entry gate" },
        { status: 400 },
      );
    }
    const stored = await storage.createStrategy(normalized);
    return NextResponse.json({ strategy: stored }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "internal error" },
      { status: 500 },
    );
  }
}
