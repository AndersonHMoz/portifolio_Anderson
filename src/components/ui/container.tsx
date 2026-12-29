import type { HTMLAttributes } from "react";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: "default" | "wide" | "narrow" | "full";
}

const containerSizes = {
  default: "max-w-[1440px]",
  wide: "max-w-[1600px]",
  narrow: "max-w-[960px]",
  full: "max-w-none",
};

export function Container({
  size = "default",
  className = "",
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      {...props}
      className={[
        "mx-auto w-full",
        "px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-20",
        containerSizes[size],
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}
