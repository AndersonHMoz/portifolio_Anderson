import type { ButtonHTMLAttributes } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: "default" | "glass" | "accent";
  size?: "sm" | "md" | "lg";
}

const variants = {
  default: [
    "border-white/[0.10]",
    "bg-[#111116]",
    "text-white/65",
    "hover:border-violet-400/35",
    "hover:bg-[#191720]",
    "hover:text-white",
  ].join(" "),

  glass: [
    "border-white/[0.12]",
    "bg-white/[0.035]",
    "text-white/70",
    "backdrop-blur-xl",
    "hover:border-white/25",
    "hover:bg-white/[0.08]",
    "hover:text-white",
  ].join(" "),

  accent: [
    "border-violet-400/25",
    "bg-gradient-to-br from-violet-500/15 via-[#171522] to-blue-500/10",
    "text-violet-200",
    "hover:border-violet-300/50",
    "hover:from-violet-500/25",
    "hover:to-blue-500/20",
    "hover:text-white",
  ].join(" "),
};

const sizes = {
  sm: "h-9 w-9 [&_svg]:h-4 [&_svg]:w-4",
  md: "h-11 w-11 [&_svg]:h-[18px] [&_svg]:w-[18px]",
  lg: "h-13 w-13 [&_svg]:h-5 [&_svg]:w-5",
};

export function IconButton({
  label,
  variant = "default",
  size = "md",
  className = "",
  children,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      type={type}
      aria-label={label}
      title={label}
      className={[
        "group/icon relative isolate inline-flex shrink-0",
        "items-center justify-center overflow-hidden",
        "rounded-full border",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_4px_14px_rgba(0,0,0,0.18)]",
        "transition-[background,border-color,color,transform,box-shadow]",
        "duration-300 ease-out",
        "hover:-translate-y-0.5",
        "hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_8px_24px_rgba(0,0,0,0.28)]",
        "active:translate-y-0 active:scale-[0.96]",
        "focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-violet-400/70",
        "focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080c]",
        "disabled:pointer-events-none disabled:opacity-40",
        variants[variant],
        sizes[size],
        className,
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className={[
          "pointer-events-none absolute inset-0 rounded-full",
          "bg-gradient-to-br from-white/[0.09] via-transparent to-transparent",
          "opacity-50 transition-opacity duration-300",
          "group-hover/icon:opacity-100",
        ].join(" ")}
      />

      <span
        className={[
          "relative z-10 inline-flex items-center justify-center",
          "transition-transform duration-300 ease-out",
          "group-hover/icon:scale-110",
        ].join(" ")}
      >
        {children}
      </span>
    </button>
  );
}
