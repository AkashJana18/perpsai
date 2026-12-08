import type { ChatMessage } from "@/types/strategy";

export class LlmError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LlmError";
  }
}

export interface CompleteOptions {
  json?: boolean;
  temperature?: number;
}

export async function completeChat(
  messages: ChatMessage[],
  opts: CompleteOptions = {},
): Promise<string> {
  const openaiKey = process.env.OPENAI_API_KEY;
  const anthropicKey = process.env.ANTHROPIC_API_KEY;

  if (anthropicKey && !openaiKey) {
    return anthropicComplete(messages, opts);
  }
  if (!openaiKey) {
    throw new LlmError("no llm provider key configured");
  }
  return openaiComplete(messages, opts);
}

async function openaiComplete(
  messages: ChatMessage[],
  opts: CompleteOptions,
): Promise<string> {
  const model = process.env.LLM_MODEL || "gpt-4o-mini";
  const baseUrl =
    process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: opts.temperature ?? 0.2,
      ...(opts.json ? { response_format: { type: "json_object" } } : {}),
    }),
  });
  if (!res.ok) {
    throw new LlmError(`openai responded with ${res.status}`);
  }
  const data = (await res.json()) as {
    choices: Array<{ message: { content: string } }>;
  };
  return data.choices[0].message.content;
}

async function anthropicComplete(
  messages: ChatMessage[],
  opts: CompleteOptions,
): Promise<string> {
  const model = process.env.LLM_MODEL || "claude-sonnet-4-5";
  const system =
    messages
      .filter((message) => message.role === "system")
      .map((message) => message.content)
      .join("\n") || undefined;
  const rest = messages
    .filter((message) => message.role !== "system")
    .map((message) => ({ role: message.role, content: message.content }));

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY ?? "",
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      system,
      messages: rest,
      max_tokens: 1024,
      temperature: opts.temperature ?? 0.2,
    }),
  });
  if (!res.ok) {
    throw new LlmError(`anthropic responded with ${res.status}`);
  }
  const data = (await res.json()) as {
    content: Array<{ type: string; text?: string }>;
  };
  return data.content.map((block) => block.text ?? "").join("");
}
