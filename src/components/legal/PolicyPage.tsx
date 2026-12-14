import type { ReactNode } from "react";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export type PolicySection = {
  id: string;
  heading: string;
  body: ReactNode;
};

type PolicyPageProps = {
  title: ReactNode;
  description: string;
  summaryTitle: string;
  summaryBody: string;
  sections: PolicySection[];
};

export function PolicyPage({
  title,
  description,
  summaryTitle,
  summaryBody,
  sections,
}: PolicyPageProps) {
  return (
    <>
      <section className="border-b border-forest/10 bg-cream-deep py-10 sm:py-12">
        <div className="container-site">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
            Policies
          </p>
          <h1 className="mt-1.5 max-w-3xl text-display-md text-forest-deep">
            {title}
          </h1>
          <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
            {description}
          </p>
        </div>
      </section>

      <section className="bg-cream py-section">
        <div className="container-site grid items-start gap-8 lg:grid-cols-[0.34fr_0.66fr] lg:gap-12">
          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="rounded-lg border border-forest/12 bg-white p-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-forest">
                On this page
              </h2>
              <nav aria-label="On this page" className="mt-4">
                <ol className="space-y-2.5">
                  {sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex items-baseline gap-2.5 text-sm text-ink-muted transition-colors hover:text-forest"
                      >
                        <span className="text-xs font-semibold tabular-nums text-gold-dark">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{section.heading}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>

            <div className="rounded-lg border border-forest/12 bg-cream-deep p-5">
              <p className="font-display text-lg text-forest-deep">
                {summaryTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {summaryBody}
              </p>
            </div>

            <ButtonLink href="/contact" variant="outline" size="md">
              Contact Us
            </ButtonLink>
          </aside>

          <article className="overflow-hidden rounded-lg border border-forest/12 bg-white">
            <div className="divide-y divide-forest/10 px-6 sm:px-8">
              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 py-6"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-semibold tabular-nums text-gold-dark">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-display text-xl font-medium text-forest-deep sm:text-2xl">
                      {section.heading}
                    </h2>
                  </div>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-muted sm:pl-7">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>

            <div className="border-t border-forest/10 bg-sage-light px-6 py-5 sm:px-8">
              <p className="text-sm leading-relaxed text-forest-deep">
                Questions? Contact {siteConfig.name} at{" "}
                <a
                  href={siteConfig.contact.phone.href}
                  className="font-semibold text-forest underline decoration-gold underline-offset-4"
                >
                  {siteConfig.contact.phone.display}
                </a>{" "}
                or{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-forest underline decoration-gold underline-offset-4"
                >
                  visit our contact page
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
