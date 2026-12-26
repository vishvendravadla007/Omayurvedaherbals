import { Leaf, Lightbulb, Target } from "lucide-react";

import { aboutContent } from "@/content/about";
import { cn } from "@/lib/utils";

const pillarIcons = {
  lightbulb: Lightbulb,
  target: Target,
  leaf: Leaf,
} as const;

export function VisionMissionValues({ className }: { className?: string }) {
  return (
    <div className={cn("grid grid-cols-1 gap-5 md:grid-cols-3", className)}>
      {aboutContent.pillars.map((pillar) => {
        const Icon = pillarIcons[pillar.icon];
        return (
          <article
            key={pillar.id}
            className="flex h-full flex-col items-center rounded-lg border border-forest/12 bg-white p-6 text-center sm:p-7"
          >
            <span
              aria-hidden="true"
              className="flex size-12 items-center justify-center rounded-full bg-sage-light text-forest"
            >
              <Icon className="size-5" strokeWidth={1.75} />
            </span>
            <h3 className="mt-4 font-sans text-base font-bold uppercase tracking-wider text-forest-deep">
              {pillar.heading}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {pillar.body}
            </p>
          </article>
        );
      })}
    </div>
  );
}
