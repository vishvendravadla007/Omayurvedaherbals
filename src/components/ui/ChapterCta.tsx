import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

type ChapterCtaProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  body: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  whatsapp?: { label: string; context: string; productName?: string };
};

/**
 * Shared closing call-to-action for finished chapters. Unlike the centred
 * homepage CTA, this is an editorial split layout so interior pages keep their
 * own rhythm.
 */
export function ChapterCta({
  id,
  eyebrow,
  title,
  body,
  primary,
  secondary,
  whatsapp,
}: ChapterCtaProps) {
  return (
    <section
      aria-labelledby={id}
      className="relative isolate overflow-hidden border-t border-forest/10 bg-cream-light py-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-40 top-1/2 size-[34rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,182,111,0.13),transparent_70%)]" />
        <div className="arch absolute -bottom-56 -right-24 h-[38rem] w-[30rem] border border-forest/[0.06]" />
        <div className="arch absolute -bottom-48 -right-14 h-[32rem] w-[25rem] border border-gold/15" />
      </div>

      <div className="container-site relative">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-20">
          <Reveal>
            <SectionLabel>{eyebrow}</SectionLabel>
            <h2
              id={id}
              className="mt-6 max-w-[14ch] text-display-sm text-forest-deep"
            >
              {title}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-[0.9375rem] leading-[1.9] text-ink/70">
              {body}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink
                href={primary.href}
                variant="forest"
                size="lg"
              >
                {primary.label}
              </ButtonLink>
              {secondary ? (
                <ButtonLink
                  href={secondary.href}
                  variant="outline"
                  size="lg"
                >
                  {secondary.label}
                </ButtonLink>
              ) : null}
              {whatsapp ? (
                <WhatsAppButton
                  label={whatsapp.label}
                  context={whatsapp.context}
                  productName={whatsapp.productName}
                  variant="outline"
                  size="lg"
                />
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
