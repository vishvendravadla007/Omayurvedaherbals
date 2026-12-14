import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionLabelProps = {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
  align?: "left" | "center";
};

export function SectionLabel({
  children,
  tone = "dark",
  className,
  align = "left",
}: SectionLabelProps) {
  return (
    <p
      className={cn(
        "font-sans text-xs font-semibold uppercase tracking-wider",
        align === "center" && "text-center",
        tone === "light" ? "text-gold-light" : "text-gold-dark",
        className,
      )}
    >
      {children}
    </p>
  );
}
