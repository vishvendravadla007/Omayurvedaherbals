import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionLabelProps = {
  children: ReactNode;
  index?: string;
  tone?: "dark" | "light";
  className?: string;
  align?: "left" | "center";
};

/** Editorial eyebrow: index, hairline and tracked label. */
export function SectionLabel({
  children,
  index,
  tone = "dark",
  className,
  align = "left",
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3",
        align === "center" && "justify-center",
        className,
      )}
    >
      {index ? (
        <span
          className={cn(
            "font-sans text-[0.5625rem] font-semibold tabular-nums tracking-[0.18em]",
            tone === "light" ? "text-gold-light/90" : "text-gold-dark",
          )}
        >
          {index}
        </span>
      ) : null}
      <span
        className={cn(
          "h-px w-8",
          tone === "light" ? "bg-gold-light/50" : "bg-gold/60",
        )}
        aria-hidden="true"
      />
      <span
        className="lime-signal size-1 shrink-0 rounded-full"
        aria-hidden="true"
      />
      <span
        className={cn(
          "eyebrow",
          tone === "light" ? "text-cream/85" : "text-ink/75",
        )}
      >
        {children}
      </span>
    </div>
  );
}
