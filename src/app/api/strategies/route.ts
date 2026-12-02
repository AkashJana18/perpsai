import { NextResponse } from "next/server";
import { strategySchema } from "@/lib/agent/schema";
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
    const stored = await storage.createStrategy(parsed.data);
    return NextResponse.json({ strategy: stored }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "internal error" },
      { status: 500 },
    );
  }
}
