import { NextResponse } from "next/server";
import { createMarket, PmAmmError } from "@/lib/venues/pm-amm";

export async function POST(request: Request) {
  let body: { question?: string; durationDays?: number };
  try {
    body = (await request.json()) as {
      question?: string;
      durationDays?: number;
    };
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }

  const question = (body.question ?? "").trim();
  if (!question) {
    return NextResponse.json(
      { error: "question is required" },
      { status: 400 },
    );
  }
  if (Buffer.byteLength(question, "utf8") > 64) {
    return NextResponse.json(
      { error: "question must be 64 bytes or fewer" },
      { status: 400 },
    );
  }

  const durationDays = Math.min(Math.max(Number(body.durationDays ?? 7), 1), 30);

  try {
    const market = await createMarket(question, durationDays);
    return NextResponse.json({ market }, { status: 201 });
  } catch (err) {
    if (err instanceof PmAmmError) {
      return NextResponse.json({ error: err.message }, { status: 502 });
    }
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "market creation failed",
      },
      { status: 500 },
    );
  }
}
