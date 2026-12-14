import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionLabelProps = {
  children: ReactNode;
  index?: string;
  tone?: "dark" | "light";
  className?: string;
  align?: "left" | "center";
};

/** Clean section eyebrow with optional hairline rule. */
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
        "flex items-center gap-2.5",
        align === "center" && "justify-center",
        className,
      )}
    >
      {index ? (
        <span
          className={cn(
            "font-sans text-xs font-semibold tabular-nums tracking-label",
            tone === "light" ? "text-gold-light" : "text-gold-dark",
          )}
        >
          {index}
        </span>
      ) : null}
      <span
        className={cn(
          "h-px w-6",
          tone === "light" ? "bg-gold-light/60" : "bg-gold",
        )}
        aria-hidden="true"
      />
      <span
        className={cn(
          "eyebrow",
          tone === "light" ? "text-cream/90" : "text-forest",
        )}
      >
        {children}
      </span>
    </div>
  );
}
