import type { HTMLAttributes } from "react";

interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "accent" | "glow";
  spacing?: "none" | "sm" | "md" | "lg";
}

const variants = {
  default: "bg-white/[0.09]",
  accent:
    "bg-gradient-to-r from-transparent via-violet-400/50 to-transparent",
  glow:
    "bg-gradient-to-r from-transparent via-violet-400/70 to-blue-400/50",
};

const spacings = {
  none: "",
  sm: "my-4 sm:my-5",
  md: "my-8 sm:my-10",
  lg: "my-12 sm:my-16",
};

export function Divider({
  variant = "default",
  spacing = "none",
  className = "",
  ...props
}: DividerProps) {
  return (
    <div
      {...props}
      role="separator"
      className={[
        "relative isolate h-px w-full shrink-0",
        variants[variant],
        spacings[spacing],
        className,
      ].join(" ")}
    >
      {variant === "glow" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[15%] -top-px -z-10 h-3 bg-gradient-to-r from-violet-500/0 via-violet-500/15 to-blue-500/0 blur-md"
        />
      )}
    </div>
  );
}
