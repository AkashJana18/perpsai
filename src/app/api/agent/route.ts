import { NextResponse } from "next/server";
import { extractStrategy, summarizeStrategy } from "@/lib/agent/extract";
import { detectMarketRequest } from "@/lib/agent/market-request";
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

  const marketRequest = detectMarketRequest(userMessage);
  if (marketRequest) {
    const reply: AgentReply = {
      needsClarification: false,
      questions: [],
      strategy: null,
      source: "fallback",
      marketRequest,
      reply: `Market request drafted: "${marketRequest.question}". Creating it on devnet seeds it with 50 mUSDC of liquidity at 50/50 odds.`,
    };
    return NextResponse.json(reply);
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
