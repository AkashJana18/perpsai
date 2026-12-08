"use client";

import { useId } from "react";
import type { SVGProps } from "react";

/**
 * PerpsAI mark: a candlestick (perps) with a four-point spark (AI),
 * colored with the CoinGecko green and blue system. Minimal, one glyph.
 */
export function LogoMark({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient
          id={`${id}-body`}
          x1="13"
          y1="10"
          x2="19"
          y2="26"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#a6d45c" />
          <stop offset="0.55" stopColor="#8dc63f" />
          <stop offset="1" stopColor="#5f8f1f" />
        </linearGradient>
      </defs>
      {/* wicks */}
      <line
        x1="16"
        y1="3.5"
        x2="16"
        y2="9.5"
        stroke="rgba(255,255,255,0.5)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="16"
        y1="24"
        x2="16"
        y2="28.5"
        stroke="rgba(255,255,255,0.5)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* body */}
      <rect x="12.6" y="9.5" width="6.8" height="14.5" rx="1.7" fill={`url(#${id}-body)`} />
      {/* blue price tick */}
      <path
        d="M4 25l4.2-3.6L12 25l4.6-6.4"
        stroke="#0093da"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      {/* spark */}
      <path
        d="M24.2 3.4c.85 2 2.15 3.3 4.15 4.15-2 0.85-3.3 2.15-4.15 4.15-.85-2-2.15-3.3-4.15-4.15 2-.85 3.3-2.15 4.15-4.15Z"
        fill="#a6d45c"
      />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  size?: number;
  showWordmark?: boolean;
}

export function Logo({ className = "", size = 26, showWordmark = true }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className="grid shrink-0 place-items-center rounded-[9px] border border-white/10 bg-[#0f1010] shadow-panel"
        style={{ width: size + 10, height: size + 10 }}
      >
        <LogoMark style={{ width: size, height: size }} />
      </span>
      {showWordmark && (
        <span className="text-[15px] font-medium tracking-wide text-white">
          PerpsAI
        </span>
      )}
    </span>
  );
}
