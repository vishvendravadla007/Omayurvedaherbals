import { BotanicalBranch, LeafGlyph } from "@/components/brand/Botanical";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { homeContent } from "@/content/home";

export function ExperienceTeaser() {
  const { experience } = homeContent;

  return (
    <section
      aria-labelledby="experience-heading"
      className="relative overflow-hidden bg-cream py-section"
    >
      <div className="container-site">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-forest/10 bg-[linear-gradient(135deg,#f6faf1_0%,#e6f0de_52%,#f8e4d8_125%)] px-6 py-14 shadow-[0_34px_80px_-56px_rgba(36,92,56,0.45)] sm:px-10 lg:px-16 lg:py-20">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -left-32 -top-40 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.22),transparent_68%)]" />
              <div className="absolute -bottom-28 right-0 size-[26rem] rounded-full bg-white/50 blur-3xl" />
              <div className="grain-overlay absolute inset-0 opacity-[0.035] mix-blend-multiply" />
            </div>

            <div className="relative z-10 grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16">
              <div>
                <SectionLabel index="04">{experience.eyebrow}</SectionLabel>

                <h2
                  id="experience-heading"
                  className="mt-6 max-w-[14ch] text-display-xs text-forest-deep sm:text-display-sm"
                >
                  {experience.titleBefore}{" "}
                  <span className="font-accent-italic text-gold-dark">
                    {experience.titleAccent}
                  </span>
                  {experience.titleAfter}
                </h2>

                <p className="mt-6 max-w-md text-[0.9375rem] leading-[1.9] text-ink/70 sm:text-base">
                  {experience.body}
                </p>

                <div className="mt-9 flex flex-col gap-5 xl:flex-row xl:items-center">
                  <ButtonLink
                    href={experience.cta.href}
                    variant="forest"
                    size="lg"
                    className="shrink-0 whitespace-nowrap"
                  >
                    {experience.cta.label}
                  </ButtonLink>
                  <span className="inline-flex items-center gap-2 text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-forest/75">
                    <span
                      aria-hidden="true"
                      className="size-1 animate-breathe rounded-full bg-gold-dark"
                    />
                    {experience.note}
                  </span>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[18rem] sm:max-w-[22rem] lg:ml-auto lg:mr-0">
                <div
                  aria-hidden="true"
                  className="absolute -inset-5 rounded-full border border-dashed border-gold-dark/25"
                />
                <div
                  aria-hidden="true"
                  className="absolute -inset-10 rounded-full border border-forest/10"
                />

                <div className="relative aspect-square overflow-hidden rounded-full border border-forest/15 bg-[radial-gradient(circle_at_50%_30%,#ffffff_0%,#eaf2e2_46%,#d5e5c9_100%)]">
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-[10%] size-[58%] -translate-x-1/2 rounded-full border border-gold/30"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-[16%] size-[44%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_44%_38%,rgba(255,255,255,0.95),rgba(229,184,75,0.22)_52%,transparent_72%)]"
                  />
                  <BotanicalBranch
                    className="absolute bottom-[2%] left-1/2 h-[82%] w-[54%] -translate-x-1/2 text-forest/75"
                    strokeWidth={0.9}
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_52%,rgba(255,252,245,0.45)_100%)]"
                  />

                  <div className="absolute inset-x-8 bottom-7 z-10 border-t border-forest/15 pt-3 text-center">
                    <p className="text-[0.4375rem] font-semibold uppercase tracking-[0.2em] text-forest/70">
                      A world being grown
                    </p>
                    <p className="mt-1 font-display text-base leading-none text-forest-deep">
                      3D prelude
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-4 size-1 -translate-x-1/2 animate-breathe rounded-full bg-gold-dark/70"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1/3 left-5 size-0.5 animate-breathe rounded-full bg-forest/50 [animation-delay:1.4s]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-7 top-1/3 size-0.5 animate-breathe rounded-full bg-forest/50 [animation-delay:2.6s]"
                  />

                  <div
                    aria-hidden="true"
                    className="grain-overlay absolute inset-0 opacity-[0.04] mix-blend-multiply"
                  />
                </div>

                <div className="mt-5 flex items-center justify-center gap-2 text-forest/70">
                  <LeafGlyph className="size-3 text-gold-dark" />
                  <span className="text-[0.5rem] font-semibold uppercase tracking-[0.22em]">
                    Prelude · In development
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
