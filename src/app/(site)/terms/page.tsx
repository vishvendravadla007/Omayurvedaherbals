import type { Metadata } from "next";
import Link from "next/link";

import { PolicyPage } from "@/components/legal/PolicyPage";

export const metadata: Metadata = {
  title: {
    absolute: "Terms & Disclaimer | Omayurveda Herbals",
  },
  description:
    "Terms of use and product-information notes for the Omayurveda Herbals catalogue and enquiry website.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <PolicyPage
      title={
        <>
          Clear terms,{" "}
          <span className="font-accent-italic text-gold-dark">
            honest details.
          </span>
        </>
      }
      description="How this website is intended to be used, what its product information can and cannot tell you, and where to confirm the details that matter."
      draftTitle="A working draft, pending legal review"
      draftBody="This page summarises how the site is built today. It is not a substitute for terms reviewed by the business and its legal adviser."
      sections={[
        {
          id: "purpose",
          heading: "Purpose of this website",
          body: (
            <>
              <p>
                This website presents the Omayurveda Herbals product range and
                provides a way to enquire with the business. It does not sell
                products online, take payment or fulfil orders.
              </p>
              <p>
                Any purchase or supply arrangement is discussed directly with
                the business and is subject to its own terms.
              </p>
            </>
          ),
        },
        {
          id: "product-information",
          heading: "Product information",
          body: (
            <>
              <p>
                Product names, pack sizes, prices, ingredient panels and other
                label details are presented from the packaging photographed for
                this catalogue and the information supplied for it. A
                transcription can contain errors or may not reflect a later
                batch.
              </p>
              <p>
                The physical pack and its printed information should always be
                treated as the final reference. Where a printed detail has not
                been verified, the website displays a clear placeholder rather
                than an assumed value.
              </p>
            </>
          ),
        },
        {
          id: "prices",
          heading: "Prices and availability",
          body: (
            <>
              <p>
                Prices shown are in INR and are taken from the packs reviewed
                for this catalogue. Prices and availability can change.
              </p>
              <p>
                Confirm the current price, pack size and availability with the
                business before making a decision. A price shown here is not a
                live checkout quote.
              </p>
            </>
          ),
        },
        {
          id: "medical-advice",
          heading: "No medical advice",
          body: (
            <>
              <p>
                The information on this website is provided for general product
                reference only. It is not medical advice, a diagnosis, a
                prescription or a recommendation to use a product for a health
                condition, and it is not intended to replace consultation with a
                qualified practitioner.
              </p>
              <p>
                If you are pregnant, nursing, taking medication, preparing for
                surgery or managing a health condition, speak to a qualified
                practitioner before using any product. If you experience an
                adverse reaction, stop use and seek medical attention.
              </p>
              <p>
                Omayurveda Herbals does not publish therapeutic claims on this
                website where they have not been verified. The presence of a
                claim on a product pack is not an endorsement by this website.
              </p>
            </>
          ),
        },
        {
          id: "external-services",
          heading: "External services and links",
          body: (
            <p>
              Enquiries may open WhatsApp, your phone app, your email app or a
              maps service. Those services are provided by third parties and are
              subject to their own terms and privacy practices. The business is
              not responsible for how those services operate.
            </p>
          ),
        },
        {
          id: "brand-content",
          heading: "Brand and content",
          body: (
            <p>
              The Omayurveda Herbals name, logo and product photography are
              presented for the purpose of this website. They should not be
              copied, reused or redistributed without permission from the
              business. Final ownership and usage terms are to be confirmed
              before publication.
            </p>
          ),
        },
        {
          id: "contact",
          heading: "Contact",
          body: (
            <>
              <p>
                Questions about these terms can be prepared through the{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-forest underline decoration-gold/50 underline-offset-4 transition-colors hover:text-forest-deep"
                >
                  contact page
                </Link>
                . Official contact details will be published once confirmed.
              </p>
              <p>
                You can also read the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-forest underline decoration-gold/50 underline-offset-4 transition-colors hover:text-forest-deep"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
