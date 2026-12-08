import { cn } from "@/lib/utils";

/**
 * Aceternity-style spotlight, retuned to the CoinGecko green and blue
 * accents. Two soft, offset cones wash the hero from above.
 */
export function Spotlight({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 3787 2842"
      fill="none"
      className={cn(
        "pointer-events-none absolute -top-40 left-1/2 h-[150%] w-[180%] -translate-x-1/2 opacity-90",
        className,
      )}
    >
      <g filter="url(#spotlight-green)">
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill="#8dc63f"
          fillOpacity="0.16"
        />
      </g>
      <g filter="url(#spotlight-blue)">
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(0.851344 -0.52427 -0.52427 -0.851344 -225.534 379.514)"
          fill="#0093da"
          fillOpacity="0.12"
        />
      </g>
      <defs>
        <filter
          id="spotlight-green"
          x="0"
          y="0"
          width="3787"
          height="2842"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="151" />
        </filter>
        <filter
          id="spotlight-blue"
          x="0"
          y="0"
          width="3787"
          height="2842"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="106.8" />
        </filter>
      </defs>
    </svg>
  );
}
