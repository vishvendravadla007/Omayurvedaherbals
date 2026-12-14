import { Info } from "lucide-react";
import type { ReactNode } from "react";

interface PendingNoteProps {
  title?: string;
  children: ReactNode;
}

export function PendingNote({
  title = "Information pending",
  children,
}: PendingNoteProps) {
  return (
    <div className="rounded-2xl border border-gold/40 bg-gold-light/15 p-4 sm:p-5">
      <div className="flex gap-3">
        <Info
          size={17}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-gold-ink"
        />
        <div>
          <p className="text-[10px] font-bold uppercase tracking-label text-gold-ink">
            {title}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{children}</p>
        </div>
      </div>
    </div>
  );
}
