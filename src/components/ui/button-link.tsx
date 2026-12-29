import Link from "next/link";
import type { ComponentProps } from "react";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary:
    "border border-violet-300/20 bg-violet-300 text-[#09090d] shadow-[0_10px_35px_rgba(139,92,246,0.22)] hover:-translate-y-0.5 hover:border-violet-200 hover:bg-violet-200 hover:shadow-[0_16px_45px_rgba(139,92,246,0.32)]",

  secondary:
    "border border-white/15 bg-white/[0.04] text-white hover:-translate-y-0.5 hover:border-violet-300/30 hover:bg-violet-400/[0.08]",

  ghost:
    "border border-transparent text-white/55 hover:border-white/[0.07] hover:bg-white/[0.04] hover:text-white",
};

export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      {...props}
      className={[
        "group inline-flex min-h-12 items-center justify-center gap-2",
        "rounded-xl px-6 py-3",
        "text-sm font-semibold",
        "transition-all duration-300",
        "focus-visible:outline-none",
        "focus-visible:ring-2",
        "focus-visible:ring-violet-400",
        "focus-visible:ring-offset-2",
        "focus-visible:ring-offset-[#08080c]",
        variants[variant],
        className,
      ].join(" ")}
    >
      {children}
    </Link>
  );
}
