"use client";

import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { sampleDecisions } from "@/lib/sample-data";
import type { DecisionEntry } from "@/types/db";

const actionTone = {
  ENTER: "up",
  EXIT: "down",
  WATCH: "accent",
  AVOID: "neutral",
} as const;

interface TickResult {
  ticked: number;
  decisions: Array<{ market: string; source: string }>;
}

function timeOf(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleTimeString("en-GB", { hour12: false });
}

export function DecisionLog() {
  const [decisions, setDecisions] = useState<DecisionEntry[] | null>(null);
  const [ticking, setTicking] = useState(false);
  const [autoTick, setAutoTick] = useState(false);
  const [lastTick, setLastTick] = useState<TickResult | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/decisions");
    if (res.ok) {
      const data = (await res.json()) as { decisions: DecisionEntry[] };
      setDecisions(data.decisions);
    }
  }, []);

  const runTick = useCallback(async () => {
    setTicking(true);
    try {
      const res = await fetch("/api/paper/tick", { method: "POST" });
      if (res.ok) {
        const data = (await res.json()) as TickResult;
        setLastTick(data);
      }
      await load();
    } finally {
      setTicking(false);
    }
  }, [load]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/decisions")
      .then((res) =>
        res.ok ? (res.json() as Promise<{ decisions: DecisionEntry[] }>) : null,
      )
      .then((data) => {
        if (!cancelled && data) setDecisions(data.decisions);
      })
      .catch(() => {
        /* keep sample rows on failure */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!autoTick) return;
    const interval = setInterval(() => {
      void runTick();
    }, 60_000);
    return () => {
      clearInterval(interval);
    };
  }, [autoTick, runTick]);

  const rows = decisions && decisions.length > 0 ? decisions : null;
  const showSample = rows === null;

  return (
    <Card padded={false} className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5">
        <CardHeader
          title="Decision log"
          right={
            <Badge tone={showSample ? "neutral" : "up"}>
              {showSample ? "sample" : "live"}
            </Badge>
          }
        />
        <div className="flex items-center gap-3">
          {lastTick && (
            <span className="font-mono text-[10px] text-white/40">
              {lastTick.ticked} decision{lastTick.ticked === 1 ? "" : "s"} this
              tick
              {lastTick.decisions.some((d) => d.source === "live")
                ? " (live data)"
                : " (demo data)"}
            </span>
          )}
          <button
            type="button"
            onClick={() => setAutoTick((current) => !current)}
            className={`rounded-[10px] border px-3 py-1.5 font-mono text-xs transition-colors ${
              autoTick
                ? "border-accent/40 bg-accent/10 text-accent"
                : "border-line text-white/50 hover:text-white"
            }`}
          >
            auto: {autoTick ? "on" : "off"}
          </button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => void runTick()}
            disabled={ticking}
          >
            {ticking ? "ticking..." : "Run paper tick"}
          </Button>
        </div>
      </div>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-line font-mono text-[10px] uppercase tracking-wider text-white/40">
              <th className="whitespace-nowrap px-5 py-2 font-medium">Time</th>
              <th className="whitespace-nowrap px-5 py-2 font-medium">Market</th>
              <th className="whitespace-nowrap px-5 py-2 font-medium">Decision</th>
              <th className="whitespace-nowrap px-5 py-2 font-medium">Size</th>
              <th className="whitespace-nowrap px-5 py-2 font-medium">Trigger</th>
            </tr>
          </thead>
          <tbody>
            {(rows ?? sampleDecisions).map((row, i) => (
              <tr
                key={i}
                className="border-b border-line/50 font-mono text-xs tabular-nums last:border-0"
              >
                <td className="whitespace-nowrap px-5 py-3 text-white/40">
                  {"createdAt" in row ? timeOf(row.createdAt) : row.time}
                </td>
                <td className="whitespace-nowrap px-5 py-3 text-white/80">
                  {row.market}
                </td>
                <td className="whitespace-nowrap px-5 py-3">
                  <Badge tone={actionTone[row.action]}>{row.action}</Badge>
                </td>
                <td className="whitespace-nowrap px-5 py-3 text-white/60">
                  {row.size}
                </td>
                <td className="max-w-80 truncate whitespace-nowrap px-5 py-3 text-white/50">
                  {row.gate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-line px-5 py-3 font-mono text-[10px] text-white/30">
        {showSample
          ? "Sample rows shown until the first paper tick. Every number links to its source call."
          : "Decisions are simulated fills on live or demo data. Paper only."}
      </p>
    </Card>
  );
}
