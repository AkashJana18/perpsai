import { NextResponse } from "next/server";
import { extractStrategy, summarizeStrategy } from "@/lib/agent/extract";
import type { AgentReply, ChatRequest } from "@/types/strategy";

export async function POST(request: Request) {
  let body: ChatRequest;
  try {
    body = (await request.json()) as ChatRequest;
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }

  const userMessage = [...body.messages]
    .reverse()
    .find((message) => message.role === "user")?.content;

  if (!userMessage) {
    return NextResponse.json({ error: "no user message" }, { status: 400 });
  }

  const { result, source } = await extractStrategy(userMessage);

  const reply: AgentReply = {
    ...result,
    source,
    reply: result.strategy
      ? `Strategy drafted: ${summarizeStrategy(result.strategy)}. Paper mode by default. Confirm and I will start the bot.`
      : result.questions[0] ?? "Tell me more about the strategy you want.",
  };

  return NextResponse.json(reply);
}
