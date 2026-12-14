import type { Metadata } from "next";

import { PageHero } from "@/components/ui/page-hero";
import { PendingNote } from "@/components/ui/pending-note";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How OM AYURVEDA HERBALS handles information on this website and through product enquiries.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Policies"
        title="Privacy Policy"
        description="A plain-language summary of how this website and its product enquiries handle information."
      />

      <section className="container py-14 lg:py-20">
        <div className="max-w-3xl">
          <PendingNote title="Draft for administrator review">
            This policy is a working draft for the OM AYURVEDA HERBALS website.
            It should be reviewed and finalised by the business, with legal
            advice where appropriate, before the site is published.
          </PendingNote>

          <div className="mt-10 space-y-9 text-[14px] leading-relaxed text-muted">
            <section>
              <h2 className="font-display text-[1.55rem] font-medium text-forest-deep">
                What this website does
              </h2>
              <p className="mt-3">
                This is a product catalogue and enquiry website. It does not
                create customer accounts, process payments, take orders or
                provide an online checkout.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[1.55rem] font-medium text-forest-deep">
                Enquiries and personal information
              </h2>
              <p className="mt-3">
                The enquiry form on this website prepares a message and opens
                WhatsApp on your device. The website does not receive or store
                the name, phone number, product selection or message you enter.
                The message is only sent if you choose to send it in WhatsApp.
              </p>
              <p className="mt-3">
                If you contact OM AYURVEDA HERBALS by WhatsApp, phone or email,
                the information you share is handled by those services and by
                the business so it can respond to your enquiry. Those third-party
                services have their own privacy terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[1.55rem] font-medium text-forest-deep">
                Cookies and analytics
              </h2>
              <p className="mt-3">
                This website does not currently include advertising cookies or
                third-party analytics scripts. Hosting infrastructure may
                process standard technical logs, such as request and device
                information, as part of serving the website. The final hosting
                configuration should be confirmed before launch.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[1.55rem] font-medium text-forest-deep">
                Product information
              </h2>
              <p className="mt-3">
                Product names, prices, ingredient panels and manufacturer
                details are transcribed from packaging for general information.
                If there is a difference between this website and the physical
                pack, the physical pack and its printed information should take
                precedence. Please confirm details before purchase.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[1.55rem] font-medium text-forest-deep">
                Your questions
              </h2>
              <p className="mt-3">
                To ask about the information shown on this website, or to
                request a correction, contact{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-semibold text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink"
                >
                  {siteConfig.contact.email}
                </a>{" "}
                or call {siteConfig.contact.phoneDisplay}. The business address
                is {siteConfig.address.line1}, {siteConfig.address.city},{" "}
                {siteConfig.address.state} — {siteConfig.address.postalCode}.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[1.55rem] font-medium text-forest-deep">
                Changes to this policy
              </h2>
              <p className="mt-3">
                This draft may be updated when the website is finalised or when
                the way enquiries are handled changes. The published version
                should show an effective date and be reviewed periodically.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
