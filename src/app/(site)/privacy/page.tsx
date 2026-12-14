import type { Metadata } from "next";
import Link from "next/link";

import { PolicyPage } from "@/components/legal/PolicyPage";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy Policy | Omayurveda Herbals",
  },
  description:
    "A plain-language draft of how the Omayurveda Herbals website and its product enquiries handle information.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      title={
        <>
          Privacy,{" "}
          <span className="font-accent-italic text-gold-dark">
            handled plainly.
          </span>
        </>
      }
      description="A working summary of what this website does with information, what it deliberately does not collect, and how enquiries are prepared."
      draftTitle="A working draft, not a legal document yet"
      draftBody="The business and its legal adviser should review this policy before launch. It describes the website as it is built today."
      sections={[
        {
          id: "what-this-site-does",
          heading: "What this website does",
          body: (
            <>
              <p>
                This is a product catalogue and enquiry website. It does not
                create customer accounts, process payments, take orders or
                provide an online checkout.
              </p>
              <p>
                The collection is presented for general reference, with prices
                in INR and photography of the physical packs.
              </p>
            </>
          ),
        },
        {
          id: "enquiries",
          heading: "Enquiries and personal information",
          body: (
            <>
              <p>
                The enquiry form prepares a message on your device. When an
                official WhatsApp number is configured, the form can open
                WhatsApp with that message ready to send. Until then, the form
                copies the composed enquiry so you can share it through the
                channel the team publishes.
              </p>
              <p>
                This website does not receive or store the name, enquiry type
                or message you enter in the form. The message is only sent if
                you choose to send it in a messaging application.
              </p>
              <p>
                If you contact Omayurveda Herbals by WhatsApp, phone or email,
                the information you share is handled by those services and by
                the business so it can respond to your question. Those
                third-party services have their own privacy terms.
              </p>
            </>
          ),
        },
        {
          id: "cookies-analytics",
          heading: "Cookies and analytics",
          body: (
            <>
              <p>
                This website does not currently include advertising cookies or
                third-party analytics scripts. Hosting infrastructure may
                process standard technical logs, such as request and device
                information, as part of serving the website.
              </p>
              <p>
                If analytics or other tracking tools are added later, this
                policy should be updated before they are enabled.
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
                Product names, prices and pack details shown on this website are
                presented from the photographed packaging and the information
                supplied for this catalogue. Where a detail has not been
                verified, the website leaves it out or labels it as being
                confirmed rather than guessing.
              </p>
              <p>
                If there is a difference between this website and the physical
                pack, the pack and its printed information should take
                precedence. Please confirm details with the team before making a
                purchase decision.
              </p>
            </>
          ),
        },
        {
          id: "your-questions",
          heading: "Your questions",
          body: (
            <>
              <p>
                Official phone, email and business address details are being
                confirmed. Until they are published, please use the{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-forest underline decoration-gold/50 underline-offset-4 transition-colors hover:text-forest-deep"
                >
                  contact page
                </Link>{" "}
                to prepare an enquiry.
              </p>
              <p>
                No contact details are invented on this website. When official
                details are supplied, they will replace the current
                &ldquo;being confirmed&rdquo; notices.
              </p>
            </>
          ),
        },
        {
          id: "changes",
          heading: "Changes to this policy",
          body: (
            <p>
              This draft may be updated when the website is finalised or when
              the way enquiries are handled changes. A final published version
              should show an effective date and be reviewed periodically.
            </p>
          ),
        },
      ]}
    />
  );
}
