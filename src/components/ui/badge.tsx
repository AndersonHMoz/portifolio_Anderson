import type { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent";
}

export function Badge({
  variant = "default",
  className = "",
  children,
  ...props
}: BadgeProps) {
  const variants = {
    default:
      "border-white/[0.09] bg-white/[0.035] text-white/55",
    accent:
      "border-violet-400/25 bg-violet-400/[0.09] text-violet-300",
  };

  return (
    <span
      {...props}
      className={[
        "inline-flex w-fit items-center gap-2 rounded-md border",
        "px-3 py-1.5",
        "font-mono text-[9px] font-medium",
        "uppercase tracking-[0.13em]",
        "transition-colors duration-300",
        variants[variant],
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
