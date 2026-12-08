"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { sampleChat } from "@/lib/sample-data";
import type { AgentReply, MarketRequest, Strategy } from "@/types/strategy";

interface ChatEntry {
  id: number;
  role: "user" | "agent";
  text: string;
  strategy?: Strategy | null;
  confirmed?: boolean;
  marketRequest?: MarketRequest | null;
  marketResult?: { marketPda: string; explorerUrl: string } | null;
}

const initialEntries: ChatEntry[] = sampleChat.map((message, i) => ({
  id: i + 1,
  role: message.role,
  text: message.text,
}));

let nextId = initialEntries.length + 1;

function StrategyCard({
  strategy,
  confirmed,
  onConfirm,
}: {
  strategy: Strategy;
  confirmed: boolean;
  onConfirm: () => void;
}) {
  return (
    <div className="mt-2.5 rounded-xl border border-line bg-card p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
          Strategy drafted
        </span>
        {confirmed ? (
          <Badge tone="up">bot running</Badge>
        ) : (
          <Badge>paper mode</Badge>
        )}
      </div>
      <div className="mt-2 font-mono text-sm font-medium text-white/90">
        {strategy.direction.toUpperCase()} {strategy.market}
      </div>
      <dl className="mt-3 space-y-1.5 font-mono text-[11px] text-white/60">
        <div className="flex gap-2">
          <dt className="w-14 shrink-0 text-white/40">Gates</dt>
          <dd className="tabular-nums">
            {strategy.entryGates
              .map((gate) => {
                const parts = [
                  gate.metric.replaceAll("_", " "),
                  gate.operator,
                  String(gate.value),
                ];
                if (gate.unit) parts.push(gate.unit);
                return parts.join(" ");
              })
              .join(" AND ")}
          </dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-14 shrink-0 text-white/40">Exits</dt>
          <dd className="tabular-nums">
            {strategy.exitRules.length > 0
              ? strategy.exitRules
                  .map((rule) => {
                    if (rule.kind === "time" && rule.durationSeconds) {
                      return `close after ${rule.durationSeconds}s`;
                    }
                    if (rule.value !== undefined) {
                      const label = rule.kind === "stop" ? "stop" : "take";
                      return `${label} ${rule.value}${rule.unit === "percent" ? "%" : ` ${rule.unit ?? ""}`}`;
                    }
                    return rule.kind;
                  })
                  .join(", ")
              : "none set"}
          </dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-14 shrink-0 text-white/40">Risk</dt>
          <dd className="tabular-nums">
            ${strategy.risk.maxPositionUsd} max position,{" "}
            {strategy.risk.maxConcurrent} concurrent
          </dd>
        </div>
      </dl>
      {!confirmed && (
        <Button
          variant="primary"
          size="sm"
          className="mt-3"
          onClick={onConfirm}
        >
          Start paper bot
        </Button>
      )}
    </div>
  );
}

function MarketRequestCard({
  request,
  result,
  onConfirm,
}: {
  request: MarketRequest;
  result: { marketPda: string; explorerUrl: string } | null;
  onConfirm: () => void;
}) {
  return (
    <div className="mt-2.5 rounded-xl border border-line bg-card p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
          Market request
        </span>
        <Badge tone="down">pm-amm devnet</Badge>
      </div>
      <div className="mt-2 text-sm font-medium text-white/90">
        &quot;{request.question}&quot;
      </div>
      <div className="mt-1 font-mono text-[11px] text-white/50">
        {request.durationDays} days, seeded 50/50 with 50 mUSDC
      </div>
      {result ? (
        <a
          href={result.explorerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block rounded-[10px] border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-xs text-accent hover:bg-accent/15"
        >
          live on devnet &rarr;
        </a>
      ) : (
        <Button variant="primary" size="sm" className="mt-3" onClick={onConfirm}>
          Create on devnet
        </Button>
      )}
    </div>
  );
}

export function ChatPanel() {
  const [entries, setEntries] = useState<ChatEntry[]>(initialEntries);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [entries, busy]);

  async function send() {
    const text = draft.trim();
    if (!text || busy) return;

    const userEntry: ChatEntry = { id: nextId++, role: "user", text };
    setEntries((current) => [...current, userEntry]);
    setDraft("");
    setBusy(true);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content: text }],
        }),
      });
      if (!res.ok) {
        throw new Error(`agent ${res.status}`);
      }
      const reply = (await res.json()) as AgentReply;
      setEntries((current) => [
        ...current,
        {
          id: nextId++,
          role: "agent",
          text: reply.reply,
          strategy: reply.strategy,
          marketRequest: reply.marketRequest ?? null,
        },
      ]);
    } catch {
      setEntries((current) => [
        ...current,
        {
          id: nextId++,
          role: "agent",
          text: "Agent is unreachable right now. Check your keys and try again.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  async function confirm(entryId: number, strategy: Strategy) {
    setEntries((current) =>
      current.map((entry) =>
        entry.id === entryId ? { ...entry, confirmed: true } : entry,
      ),
    );
    try {
      const res = await fetch("/api/strategies", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ strategy }),
      });
      if (!res.ok) {
        throw new Error(`strategies ${res.status}`);
      }
      setEntries((current) => [
        ...current,
        {
          id: nextId++,
          role: "agent",
          text: "Paper bot started and saved. Hit Run paper tick in the decision log to see it trade live data.",
        },
      ]);
    } catch {
      setEntries((current) => [
        ...current,
        {
          id: nextId++,
          role: "agent",
          text: "Could not save the strategy right now. Check your keys and try again.",
        },
      ]);
    }
  }

  async function confirmMarket(entryId: number, request: MarketRequest) {
    try {
      const res = await fetch("/api/pm-amm/create-market", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          question: request.question,
          durationDays: request.durationDays,
        }),
      });
      const data = (await res.json()) as
        | { market?: { marketPda: string; explorerUrl: string } }
        | { error?: string };
      if (!res.ok || !("market" in data) || !data.market) {
        throw new Error("error" in data ? data.error : "market creation failed");
      }
      setEntries((current) =>
        current.map((entry) =>
          entry.id === entryId
            ? {
                ...entry,
                marketResult: {
                  marketPda: data.market!.marketPda,
                  explorerUrl: data.market!.explorerUrl,
                },
              }
            : entry,
        ),
      );
    } catch (err) {
      setEntries((current) => [
        ...current,
        {
          id: nextId++,
          role: "agent",
          text: `Could not create the market: ${
            err instanceof Error ? err.message : "unknown error"
          }`,
        },
      ]);
    }
  }

  return (
    <Card className="flex h-full min-h-96 flex-col">
      <CardHeader
        title="Agent"
        right={<Badge tone="accent">paper mode</Badge>}
      />
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto pr-1">
        {entries.map((entry) => {
          const own = entry.role === "user";
          return (
            <div
              key={entry.id}
              className={`flex ${own ? "justify-end" : "justify-start"}`}
            >
              <div className="max-w-[85%]">
                <div
                  className={`rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    own
                      ? "rounded-br-md bg-gradient-to-br from-accent-2 via-accent to-accent-deep text-accent-ink shadow-glow-soft"
                      : "rounded-bl-md bg-badge text-white/80"
                  }`}
                >
                  {entry.text}
                </div>
                {entry.strategy && (
                  <StrategyCard
                    strategy={entry.strategy}
                    confirmed={Boolean(entry.confirmed)}
                    onConfirm={() => void confirm(entry.id, entry.strategy!)}
                  />
                )}
                {entry.marketRequest && (
                  <MarketRequestCard
                    request={entry.marketRequest}
                    result={entry.marketResult ?? null}
                    onConfirm={() =>
                      void confirmMarket(entry.id, entry.marketRequest!)
                    }
                  />
                )}
              </div>
            </div>
          );
        })}
        {busy && (
          <div className="flex justify-start">
            <div className="rounded-xl rounded-bl-md bg-badge px-3.5 py-2.5 font-mono text-xs text-white/50">
              agent is thinking...
            </div>
          </div>
        )}
      </div>
      <div className="mt-4 flex gap-2">
        <Input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              void send();
            }
          }}
          placeholder="Describe a strategy: long SOL-PERP if funding stays under 0.01%..."
          disabled={busy}
        />
        <Button
          variant="primary"
          onClick={() => void send()}
          disabled={busy || draft.trim().length === 0}
        >
          Send
        </Button>
      </div>
    </Card>
  );
}
