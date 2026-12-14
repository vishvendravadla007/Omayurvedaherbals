import { BotanicalBranch } from "@/components/brand/Botanical";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { aboutContent } from "@/content/about";

export function AboutChapters() {
  const { chapters } = aboutContent;

  return (
    <section
      aria-labelledby="about-chapters-heading"
      className="relative overflow-hidden bg-cream py-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-48 top-0 size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.14),transparent_65%)]" />
        <div className="absolute -right-16 top-20 h-[34rem] w-80 text-forest opacity-[0.06]">
          <BotanicalBranch className="h-full w-full" />
        </div>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-forest/15 to-transparent" />
      </div>

      <div className="container-site relative">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
          <Reveal>
            <SectionLabel index="03">{chapters.eyebrow}</SectionLabel>
            <h2
              id="about-chapters-heading"
              className="mt-6 max-w-[12ch] text-display-xs text-forest-deep sm:text-display-sm"
            >
              {chapters.titleBefore}{" "}
              <span className="font-accent-italic text-gold-dark">
                {chapters.titleAccent}
              </span>
              {chapters.titleAfter}
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:pb-2">
            <p className="max-w-sm text-sm leading-relaxed text-ink/70">
              {chapters.body}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 border-t border-forest/10 sm:mt-16">
          {chapters.items.map((chapter, index) => (
            <Reveal key={chapter.number} delay={index * 0.06}>
              <div className="group grid gap-3 border-b border-forest/10 py-6 transition-colors duration-300 hover:bg-white/60 sm:grid-cols-[3rem_0.7fr_1.3fr_auto] sm:items-center sm:gap-6 sm:py-7">
                <span className="font-sans text-[0.5625rem] font-semibold tracking-[0.18em] text-gold-dark/85">
                  {chapter.number}
                </span>
                <h3 className="font-display text-2xl leading-tight text-forest-deep sm:text-[1.7rem]">
                  {chapter.title}
                </h3>
                <p className="text-[0.8125rem] leading-[1.8] text-ink/70">
                  {chapter.body}
                </p>
                <span className="justify-self-start rounded-full border border-forest/15 bg-white px-3 py-1.5 text-[0.4375rem] font-semibold uppercase tracking-[0.16em] text-forest/80 sm:justify-self-end">
                  {chapter.status}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-5 text-[0.625rem] leading-relaxed text-ink/60">
            {chapters.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
