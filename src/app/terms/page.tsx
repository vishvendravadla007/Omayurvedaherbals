import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/ui/page-hero";
import { PendingNote } from "@/components/ui/pending-note";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Disclaimer",
  description:
    "Terms of use and product-information disclaimer for the OM AYURVEDA HERBALS website.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Policies"
        title="Terms & Disclaimer"
        description="Terms for using this website and important notes about the product information it presents."
      />

      <section className="container py-14 lg:py-20">
        <div className="max-w-3xl">
          <PendingNote title="Draft for legal review">
            This page is a working draft. It summarises how the website is
            intended to work, but it is not a substitute for terms reviewed by
            the business and its legal adviser before publication.
          </PendingNote>

          <div className="mt-10 space-y-9 text-[14px] leading-relaxed text-muted">
            <section>
              <h2 className="font-display text-[1.55rem] font-medium text-forest-deep">
                Purpose of this website
              </h2>
              <p className="mt-3">
                This website presents the OM AYURVEDA HERBALS product range and
                provides a way to enquire with the business. It does not sell
                products online, take payment or fulfil orders. Any purchase or
                supply arrangement is discussed directly with the business and
                is subject to its own terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[1.55rem] font-medium text-forest-deep">
                Product information
              </h2>
              <p className="mt-3">
                Product names, pack sizes, MRP, ingredient panels, suggested use
                and manufacturer details are transcribed from the packaging
                photographed for this catalogue. Transcriptions can contain
                errors or may not reflect a later batch. The physical pack and
                its printed information should always be treated as the final
                reference.
              </p>
              <p className="mt-3">
                Where a printed panel has not been verified, the product page
                displays a clear placeholder rather than an assumed value. These
                placeholders are for administrator completion and do not
                constitute product information.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[1.55rem] font-medium text-forest-deep">
                Prices and availability
              </h2>
              <p className="mt-3">
                Prices shown are the MRP printed on the packs reviewed for this
                catalogue and are inclusive of taxes as stated on those packs.
                Prices and availability can change. Confirm the current price
                and pack details with the business before making any decision.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[1.55rem] font-medium text-forest-deep">
                No medical advice
              </h2>
              <p className="mt-3">
                The information on this website is provided for general product
                reference only. It is not medical advice, a diagnosis, a
                prescription or a recommendation to use a product for a health
                condition. It is not intended to replace consultation with a
                qualified medical practitioner.
              </p>
              <p className="mt-3">
                Do not use the website to make decisions about a health condition
                without professional guidance. If you are pregnant, nursing,
                taking medication, preparing for surgery or managing a health
                condition, speak to a qualified practitioner before using any
                product. If you experience an adverse reaction, stop use and
                seek medical attention.
              </p>
              <p className="mt-3">
                OM AYURVEDA HERBALS does not publish therapeutic claims on this
                website where they have not been verified. Product panels may
                contain claims that require independent review; their presence
                on a pack is not an endorsement by this website.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[1.55rem] font-medium text-forest-deep">
                External services and links
              </h2>
              <p className="mt-3">
                Enquiries may open WhatsApp, your phone app, your email app or a
                maps service. Those services are provided by third parties and
                are subject to their own terms and privacy practices. The
                business is not responsible for how those services operate.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[1.55rem] font-medium text-forest-deep">
                Brand and content
              </h2>
              <p className="mt-3">
                The OM AYURVEDA HERBALS name, logo and product photography are
                presented for the purpose of this website. They should not be
                copied, reused or redistributed without permission from the
                business. The final ownership and usage terms are to be confirmed
                before publication.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[1.55rem] font-medium text-forest-deep">
                Contact
              </h2>
              <p className="mt-3">
                Questions about these terms can be sent to{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-semibold text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink"
                >
                  {siteConfig.contact.email}
                </a>{" "}
                or asked by phone on {siteConfig.contact.phoneDisplay}. You can
                also read the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
