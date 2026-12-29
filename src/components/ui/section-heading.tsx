import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  index?: string;
  className?: string;
  accent?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  index,
  className = "",
  accent = false,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={[
        "relative w-full max-w-5xl",
        centered ? "mx-auto text-center" : "",
        className,
      ].join(" ")}
    >
      {(eyebrow || index) && (
        <div
          className={[
            "mb-6 flex items-center gap-3",
            centered ? "justify-center" : "justify-start",
          ].join(" ")}
        >
          {index && (
            <span className="font-mono text-[10px] font-medium tabular-nums tracking-[0.12em] text-violet-300/80">
              {index}
            </span>
          )}

          {index && eyebrow && (
            <span
              aria-hidden="true"
              className="h-3 w-px bg-white/15"
            />
          )}

          {eyebrow && (
            <span className="inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-white/45">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-400 to-blue-400 shadow-[0_0_10px_rgba(139,92,246,0.45)]"
              />
              {eyebrow}
            </span>
          )}
        </div>
      )}

      <h2
        className={[
          "text-balance font-semibold",
          "text-[clamp(2.6rem,6vw,5.5rem)]",
          "leading-[0.98] tracking-[-0.065em]",
          "text-white",
          "selection:bg-violet-400/30",
        ].join(" ")}
      >
        {accent ? (
          <span className="bg-gradient-to-r from-white via-violet-100 to-blue-200 bg-clip-text text-transparent">
            {title}
          </span>
        ) : (
          title
        )}
      </h2>

      {description && (
        <p
          className={[
            "mt-6 text-pretty",
            "max-w-[620px]",
            "text-sm leading-[1.9] text-white/50",
            "sm:text-base sm:leading-8",
            centered ? "mx-auto" : "",
          ].join(" ")}
        >
          {description}
        </p>
      )}

      {!centered && (
        <div className="mt-8 flex items-center gap-2">
          <span className="h-[2px] w-8 rounded-full bg-violet-400/80" />
          <span className="h-px w-12 bg-gradient-to-r from-blue-400/40 to-transparent" />
        </div>
      )}
    </div>
  );
}
