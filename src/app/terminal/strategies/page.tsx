"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import type { StoredStrategy } from "@/types/db";

function StrategyCard({ strategy }: { strategy: StoredStrategy }) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <span className="font-mono text-sm font-semibold">
          {strategy.direction.toUpperCase()} {strategy.market}
        </span>
        <Badge tone="accent">{strategy.status}</Badge>
      </div>
      <div className="mt-3 space-y-1.5 font-mono text-[11px] text-white/60">
        <div className="flex gap-2">
          <span className="w-12 shrink-0 text-white/40">Gates</span>
          <span className="tabular-nums">
            {strategy.entryGates
              .map(
                (gate) =>
                  `${gate.metric.replaceAll("_", " ")} ${gate.operator} ${gate.value}${gate.unit === "percent" ? "%" : ""}`,
              )
              .join(" AND ")}
          </span>
        </div>
        <div className="flex gap-2">
          <span className="w-12 shrink-0 text-white/40">Exits</span>
          <span className="tabular-nums">
            {strategy.exitRules.length > 0
              ? strategy.exitRules
                  .map((rule) => {
                    if (rule.kind === "time" && rule.durationSeconds) {
                      return `time ${rule.durationSeconds}s`;
                    }
                    return rule.value !== undefined
                      ? `${rule.kind} ${rule.value}${rule.unit === "percent" ? "%" : ""}`
                      : rule.kind;
                  })
                  .join(", ")
              : "none"}
          </span>
        </div>
        <div className="flex gap-2">
          <span className="w-12 shrink-0 text-white/40">Risk</span>
          <span className="tabular-nums">
            ${strategy.risk.maxPositionUsd} max, {strategy.risk.maxConcurrent}{" "}
            concurrent
          </span>
        </div>
      </div>
      <p className="mt-3 border-t border-line pt-2 font-mono text-[10px] text-white/30">
        created {new Date(strategy.createdAt).toLocaleString("en-GB")}
      </p>
    </Card>
  );
}

export default function StrategiesPage() {
  const [strategies, setStrategies] = useState<StoredStrategy[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/strategies")
      .then((res) =>
        res.ok
          ? (res.json() as Promise<{ strategies: StoredStrategy[] }>)
          : null,
      )
      .then((data) => {
        if (!cancelled && data) setStrategies(data.strategies);
      })
      .catch(() => {
        /* keep empty state */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="space-y-4">
      <Card padded={false}>
        <div className="px-5 py-4">
          <CardHeader
            title="Strategies"
            right={<Badge tone="accent">paper bots</Badge>}
          />
          <p className="max-w-xl text-sm leading-relaxed text-white/60">
            Every bot starts in the{" "}
            <Link href="/terminal" className="text-accent hover:underline">
              agent chat
            </Link>
            : describe a strategy, confirm it, and it appears here. Run a paper
            tick from the decision log to see each bot decide on live data.
          </p>
        </div>
      </Card>
      {strategies === null ? (
        <p className="font-mono text-xs text-white/40">
          loading strategies...
        </p>
      ) : strategies.length === 0 ? (
        <Card>
          <p className="text-sm text-white/60">
            No strategies yet. Try in the chat: &quot;long SOL-PERP if funding
            stays under 0.01% for an hour, stop at 5%, take profit at
            15%.&quot;
          </p>
        </Card>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {strategies.map((strategy) => (
            <StrategyCard key={strategy.id} strategy={strategy} />
          ))}
        </div>
      )}
    </div>
  );
}
