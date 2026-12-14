import type { Metadata } from "next";

import { ChapterShell } from "@/components/layout/ChapterShell";

export const metadata: Metadata = {
  title: "The Experience",
  description:
    "Step into a three-dimensional botanical world inspired by Ayurveda. The Omayurveda Herbals immersive experience is currently in development.",
};

export default function ExperiencePage() {
  return (
    <ChapterShell
      chapter="04"
      eyebrow="The Experience"
      phase="Experience in development"
      title={
        <>
          Step inside the{" "}
          <span className="font-accent-italic text-gold-dark">botanical world.</span>
        </>
      }
      description="A three-dimensional botanical journey through the visual world of Ayurveda — light, leaf and form, composed for the screen."
    >
      <div className="space-y-4">
        <p className="text-[0.9375rem] leading-[1.85] text-ink/65">
          Designed to unfold as you scroll, with a gentler static version for
          smaller screens and reduced-motion settings. Until it opens, the
          living botanical study on the homepage offers a first glimpse.
        </p>
        <div className="mt-6 grid gap-3 border-t border-forest/10 pt-6 text-[0.8125rem] text-ink/65 sm:grid-cols-2">
          {[
            "Botanical environments",
            "Scroll-led movement",
            "Interactive details",
            "Product showcase",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="size-1 rounded-full bg-gold"
              />
              {item}
            </div>
          ))}
        </div>
      </div>
    </ChapterShell>
  );
}
