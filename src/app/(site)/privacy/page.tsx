import type { Metadata } from "next";
import Link from "next/link";

import { PolicyPage } from "@/components/legal/PolicyPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy Policy | OM AYURVEDA HERBALS",
  },
  description:
    "How OM AYURVEDA HERBALS handles customer enquiries and contact information.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      description="How OM AYURVEDA HERBALS handles enquiries submitted through our website, WhatsApp, phone, or email."
      summaryTitle="Enquiry-First Website"
      summaryBody="We do not require customer accounts or collect online card payments on this website. Enquiries connect directly via WhatsApp, phone, or email."
      sections={[
        {
          id: "what-this-site-does",
          heading: "Website Purpose",
          body: (
            <>
              <p>
                This website presents the OM AYURVEDA HERBALS product range and
                allows customers to contact our team or initiate product orders
                via WhatsApp, phone, or email.
              </p>
              <p>
                The storefront does not create public customer accounts, store
                payment card information, or run third-party advertising
                trackers.
              </p>
            </>
          ),
        },
        {
          id: "enquiries",
          heading: "Enquiries and Personal Information",
          body: (
            <>
              <p>
                When you use the enquiry form on our{" "}
                <Link
                  href="/contact"
                  className="font-medium text-forest underline decoration-gold underline-offset-4"
                >
                  Contact Us page
                </Link>
                , your message is prepared on your device and opens WhatsApp so
                you can send it directly to our team (+91 98488 78029).
              </p>
              <p>
                Information you share with OM AYURVEDA HERBALS via WhatsApp,
                phone, or email is used strictly to respond to your enquiry and
                assist with your order. Third-party communication services
                (such as WhatsApp or email providers) operate under their own
                privacy policies.
              </p>
            </>
          ),
        },
        {
          id: "hosting-logs",
          heading: "Technical Logs",
          body: (
            <p>
              Standard web server infrastructure may record basic technical
              request logs (such as browser type and request timestamps) to keep
              the website reliable and secure.
            </p>
          ),
        },
        {
          id: "contact",
          heading: "Contact Information",
          body: (
            <p>
              For privacy questions, contact {siteConfig.name},{" "}
              {siteConfig.contact.address.display}, by phone at{" "}
              <a
                href={siteConfig.contact.phone.href}
                className="font-medium text-forest underline decoration-gold underline-offset-4"
              >
                {siteConfig.contact.phone.display}
              </a>{" "}
              or by email at{" "}
              <a
                href={siteConfig.contact.email.href}
                className="font-medium text-forest underline decoration-gold underline-offset-4"
              >
                {siteConfig.contact.email.display}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
