import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  mono?: boolean;
}

export function Input({ mono, className = "", ...props }: InputProps) {
  return (
    <input
      className={`w-full rounded-[10px] border border-line bg-input px-3 py-2 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-accent/60 ${
        mono ? "font-mono tabular-nums" : ""
      } ${className}`}
      {...props}
    />
  );
}
