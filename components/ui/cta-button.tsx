import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  size?: "default" | "large";
};

export function CtaButton({
  href,
  children,
  variant = "primary",
  size = "default",
  className = "",
}: Props) {
  if (variant === "primary") {
    const pad =
      size === "large"
        ? "px-8 py-5 text-sm sm:text-base"
        : "px-6 py-3.5 text-xs sm:text-sm";
    return (
      <a
        href={href}
        className={`btn-primary group inline-flex items-center gap-3 bg-blaze text-paper font-mono font-semibold uppercase tracking-[0.14em] ${pad} hover:bg-paper hover:text-ink transition-colors duration-200 ${className}`}
      >
        <span>{children}</span>
        <ArrowRight
          aria-hidden
          className="btn-arrow size-4 sm:size-5"
          strokeWidth={2.25}
        />
      </a>
    );
  }

  if (variant === "ghost") {
    return (
      <a
        href={href}
        className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] font-medium text-paper/90 border border-paper/15 px-4 py-2 hover:border-blaze hover:text-blaze transition-colors duration-200 ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] font-medium text-paper/90 hover:text-blaze transition-colors duration-200 ${className}`}
    >
      <span className="border-b border-paper/40 group-hover:border-blaze pb-1 transition-colors">
        {children}
      </span>
      <ArrowUpRight
        aria-hidden
        className="btn-arrow size-4"
        strokeWidth={2}
      />
    </a>
  );
}
