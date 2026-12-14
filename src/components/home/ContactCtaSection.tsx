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
      className="bg-cream py-section"
    >
      <div className="container-site">
        <Reveal>
          <div className="rounded-2xl border border-forest/12 bg-white p-7 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-12">
            <div className="max-w-xl">
              <SectionLabel>{cta.eyebrow}</SectionLabel>
              <h2
                id="home-cta-heading"
                className="mt-3 text-display-sm text-forest-deep"
              >
                {cta.title}
              </h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">
                {cta.body}
              </p>
              <p className="mt-3 text-xs text-ink-muted">
                {whatsappConfigured
                  ? "WhatsApp opens with a prepared enquiry message."
                  : "Our official WhatsApp number is being confirmed — enquiries open the contact page."}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <WhatsAppButton
                label={cta.whatsapp.label}
                context={cta.whatsapp.context}
                variant="forest"
                size="lg"
              />
              <ButtonLink
                href={cta.primary.href}
                variant="outline"
                size="lg"
              >
                {cta.primary.label}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
