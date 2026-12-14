import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { LeafGlyph } from "@/components/brand/Botanical";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

export type PolicySection = {
  id: string;
  heading: string;
  body: ReactNode;
};

type PolicyPageProps = {
  title: ReactNode;
  description: string;
  draftTitle: string;
  draftBody: string;
  sections: PolicySection[];
};

/**
 * Shared light editorial layout for the site's policy pages. The content is
 * deliberately marked as a working draft until the business and its adviser
 * approve the final wording.
 */
export function PolicyPage({
  title,
  description,
  draftTitle,
  draftBody,
  sections,
}: PolicyPageProps) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-cream pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-36 -top-28 size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.18),transparent_68%)]" />
          <div className="absolute -left-20 top-16 size-[28rem] rounded-full bg-sage-light/70 blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
        </div>

        <div className="container-site relative">
          <Reveal>
            <SectionLabel>Policies</SectionLabel>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-8 max-w-4xl text-display-sm text-forest-deep sm:text-display-md">
              {title}
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/70 sm:text-base">
              {description}
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <span className="mt-9 inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-cream-light px-4 py-2 text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-gold-dark">
              <LeafGlyph className="size-3.5" />
              Working draft · business review pending
            </span>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream-deep py-section">
        <div className="container-site grid items-start gap-10 lg:grid-cols-[0.34fr_0.66fr] lg:gap-16">
          <aside className="space-y-8 lg:sticky lg:top-32">
            <div>
              <h2 className="eyebrow text-ink/55">On this page</h2>
              <nav aria-label="On this page" className="mt-5">
                <ol className="space-y-2.5">
                  {sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="group flex items-baseline gap-3 text-sm text-ink/65 transition-colors duration-300 hover:text-forest-deep"
                      >
                        <span className="font-sans text-[0.5625rem] font-semibold tabular-nums tracking-[0.16em] text-gold-dark">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="border-b border-transparent pb-0.5 transition-colors duration-300 group-hover:border-forest/25">
                          {section.heading}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>

            <div className="rounded-[1.5rem] border border-forest/10 bg-white/70 p-6">
              <LeafGlyph className="size-4 text-gold-dark" />
              <p className="mt-4 font-display text-lg leading-snug text-forest-deep">
                {draftTitle}
              </p>
              <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-ink/60">
                {draftBody}
              </p>
            </div>

            <ButtonLink
              href="/contact"
              variant="outline"
              size="md"
              icon={<ArrowUpRight className="size-3.5" />}
            >
              Ask a question
            </ButtonLink>
          </aside>

          <article className="overflow-hidden rounded-[2rem] border border-forest/10 bg-white shadow-[0_32px_80px_-58px_rgba(36,92,56,0.4)]">
            <div className="border-b border-forest/10 bg-cream-light/70 px-7 py-5 sm:px-10">
              <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.22em] text-forest/65">
                Omayurveda Herbals · Policy draft
              </p>
            </div>

            <div className="divide-y divide-forest/10 px-7 sm:px-10">
              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-32 py-8 sm:py-9"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-sans text-[0.5625rem] font-semibold tabular-nums tracking-[0.18em] text-gold-dark">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-display text-[1.45rem] font-medium leading-snug text-forest-deep sm:text-[1.6rem]">
                      {section.heading}
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4 pl-0 text-sm leading-[1.85] text-ink/70 sm:pl-7">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>

            <div className="border-t border-forest/10 bg-sage/35 px-7 py-6 sm:px-10">
              <p className="text-[0.8125rem] leading-relaxed text-forest-deep/75">
                This page will be finalised once the business confirms its
                official contact details and reviews the wording. For anything
                unclear,{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-forest underline decoration-gold/50 underline-offset-4 transition-colors hover:text-forest-deep"
                >
                  contact the team
                </Link>
                .
              </p>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
