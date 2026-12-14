import { LeafGlyph } from "@/components/brand/Botanical";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { homeContent } from "@/content/home";
import { isWhatsAppConfigured } from "@/lib/whatsapp";

export function ContactCtaSection() {
  const { cta } = homeContent;
  const whatsappConfigured = isWhatsAppConfigured();

  return (
    <section
      aria-labelledby="home-cta-heading"
      className="relative isolate overflow-hidden bg-cream py-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div className="arch absolute bottom-[-38%] h-[42rem] w-[34rem] border border-forest/[0.08]" />
        <div className="arch absolute bottom-[-32%] h-[36rem] w-[28rem] border border-gold/15" />
        <div className="absolute left-1/2 top-1/2 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.16),transparent_68%)]" />
      </div>

      <div className="container-site relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <SectionLabel align="center">{cta.eyebrow}</SectionLabel>
          </Reveal>

          <Reveal delay={0.08}>
            <h2
              id="home-cta-heading"
              className="mx-auto mt-6 max-w-[22ch] text-display-sm text-forest-deep"
            >
              {cta.titleBefore}{" "}
              <span className="font-accent-italic text-gold-dark">{cta.titleAccent}</span>
              {cta.titleAfter}
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-lg text-[0.9375rem] leading-[1.9] text-ink/70">
              {cta.body}
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href={cta.primary.href} variant="forest" size="lg">
                {cta.primary.label}
              </ButtonLink>
              <WhatsAppButton
                label={cta.secondary.label}
                context={cta.secondary.context}
                variant="outline"
                size="lg"
              />
            </div>
          </Reveal>

          <Reveal delay={0.28}>
            <p className="mt-7 inline-flex items-center gap-2 text-[0.625rem] text-ink/65">
              <LeafGlyph className="size-3.5 text-gold-dark/60" />
              {whatsappConfigured
                ? "WhatsApp opens with a prepared message."
                : "The official WhatsApp number is being confirmed. Enquiries currently open the contact page."}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
