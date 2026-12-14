import type { ReactNode } from "react";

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
 * Clean closing call-to-action shared across interior pages.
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
      className="border-t border-forest/10 bg-cream py-section"
    >
      <div className="container-site">
        <div className="rounded-2xl border border-forest/12 bg-white p-7 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-xl">
            <SectionLabel>{eyebrow}</SectionLabel>
            <h2
              id={id}
              className="mt-3 text-display-sm text-forest-deep"
            >
              {title}
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">
              {body}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-0 lg:shrink-0">
            {whatsapp ? (
              <WhatsAppButton
                label={whatsapp.label}
                context={whatsapp.context}
                productName={whatsapp.productName}
                variant="forest"
                size="lg"
              />
            ) : null}
            <ButtonLink
              href={primary.href}
              variant={whatsapp ? "outline" : "forest"}
              size="lg"
            >
              {primary.label}
            </ButtonLink>
            {secondary ? (
              <ButtonLink href={secondary.href} variant="outline" size="lg">
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
