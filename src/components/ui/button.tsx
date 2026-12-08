import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-accent to-accent-2 font-semibold text-accent-ink shadow-glow-soft transition-all hover:opacity-95 hover:shadow-glow",
  secondary:
    "border border-line bg-button text-white/90 shadow-hairline hover:bg-button-hover",
  ghost: "text-white/60 hover:bg-white/5 hover:text-white",
  danger: "border border-down/30 bg-down/10 text-down hover:bg-down/15",
};

const sizes: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-2.5 text-sm",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function Button({
  variant = "secondary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-[10px] font-medium transition-colors outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps {
  variant?: Variant;
  size?: Size;
  href: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
}

const linkVariants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-accent to-accent-2 font-semibold text-accent-ink shadow-glow-soft transition-all hover:opacity-95 hover:shadow-glow",
  secondary:
    "border border-line bg-button text-white/90 shadow-hairline hover:bg-button-hover",
  ghost: "text-white/60 hover:bg-white/5 hover:text-white",
  danger: "border border-down/30 bg-down/10 text-down hover:bg-down/15",
};

export function ButtonLink({
  variant = "secondary",
  size = "md",
  href,
  external,
  className = "",
  children,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-[10px] font-medium transition-colors outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent ${linkVariants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </a>
  );
}
