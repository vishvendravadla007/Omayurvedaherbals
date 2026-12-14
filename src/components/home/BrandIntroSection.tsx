import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { homeContent } from "@/content/home";

export function BrandIntroSection() {
  const { about } = homeContent;

  return (
    <section
      aria-labelledby="brand-intro-heading"
      className="bg-cream-deep py-section"
    >
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
        <Reveal>
          <SectionLabel>{about.eyebrow}</SectionLabel>
          <h2
            id="brand-intro-heading"
            className="mt-3 max-w-md text-display-sm text-forest-deep"
          >
            {about.title}
          </h2>
          <p className="mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-ink-muted">
            {about.body}
          </p>
          <div className="mt-7">
            <ButtonLink
              href={about.cta.href}
              variant="outline"
              size="md"
              showArrow
            >
              {about.cta.label}
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="divide-y divide-forest/15 rounded-2xl border border-forest/12 bg-white p-6 sm:p-7">
            {about.highlights.map((item) => (
              <div
                key={item.title}
                className="py-4 first:pt-0 last:pb-0"
              >
                <h3 className="font-display text-lg text-forest-deep">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
