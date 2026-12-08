import type { ReactNode } from "react";

type Tone = "neutral" | "accent" | "up" | "down" | "outline";

const tones: Record<Tone, string> = {
  neutral: "border-transparent bg-badge text-white/70",
  accent: "border-accent/30 bg-accent/10 text-accent",
  up: "border-transparent bg-up/10 text-up",
  down: "border-transparent bg-down/10 text-down",
  outline: "border-line bg-transparent text-white/50",
};

interface BadgeProps {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}

export function Badge({ tone = "neutral", children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
