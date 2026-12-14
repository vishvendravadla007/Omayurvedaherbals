import type { Metadata } from "next";
import Link from "next/link";

import { PolicyPage } from "@/components/legal/PolicyPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: "Terms & Disclaimer | OM AYURVEDA HERBALS",
  },
  description:
    "Terms of use and product information disclaimer for OM AYURVEDA HERBALS.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms & Disclaimer"
      description="Terms governing the use of the OM AYURVEDA HERBALS website, product information, and WhatsApp enquiries."
      summaryTitle="Important Pack Notice"
      summaryBody="Always read the physical product label for current batch details, ingredients, and directions before use."
      sections={[
        {
          id: "purpose",
          heading: "Website Purpose",
          body: (
            <p>
              This website showcases the OM AYURVEDA HERBALS product range and
              connects customers directly with our team via WhatsApp, phone, and
              email to confirm availability, pricing, and delivery.
            </p>
          ),
        },
        {
          id: "product-information",
          heading: "Product Information",
          body: (
            <p>
              Product names, packaging photographs, and prices shown on this
              website reflect supplied catalogue data. Always inspect the
              physical product packaging for current batch numbers, expiry
              dates, ingredients, and usage directions.
            </p>
          ),
        },
        {
          id: "prices",
          heading: "Prices and Availability",
          body: (
            <p>
              Prices are listed in Indian rupees (INR) and are subject to
              confirmation with our team at the time of ordering via WhatsApp or
              phone.
            </p>
          ),
        },
        {
          id: "medical-advice",
          heading: "No Medical Advice",
          body: (
            <>
              <p>
                Content on this website is provided for general product
                information only and is not intended as medical advice,
                diagnosis, or treatment.
              </p>
              <p>
                Consult a qualified healthcare or Ayurvedic practitioner before
                using any formulation if you are pregnant, nursing, taking
                medication, or managing a medical condition.
              </p>
            </>
          ),
        },
        {
          id: "contact",
          heading: "Contact Details",
          body: (
            <p>
              {siteConfig.name} · {siteConfig.contact.address.display} · Phone:{" "}
              <a
                href={siteConfig.contact.phone.href}
                className="font-medium text-forest underline decoration-gold underline-offset-4"
              >
                {siteConfig.contact.phone.display}
              </a>{" "}
              · Email:{" "}
              <a
                href={siteConfig.contact.email.href}
                className="font-medium text-forest underline decoration-gold underline-offset-4"
              >
                {siteConfig.contact.email.display}
              </a>
              . You may also read our{" "}
              <Link
                href="/privacy"
                className="font-medium text-forest underline decoration-gold underline-offset-4"
              >
                Privacy Policy
              </Link>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
