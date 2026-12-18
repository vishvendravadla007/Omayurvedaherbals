import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { CheckoutForm } from "@/components/cart/CheckoutForm";
import {
  getStorefrontBusinessSettings,
  getStorefrontCatalogue,
} from "@/lib/data/storefront";

// Reads runtime email settings (CHECKOUT_TEST_EMAIL / notification inbox) so
// local test configuration is picked up without rebuilding.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Confirm your delivery details, review your final price, and email an order summary for OM AYURVEDA HERBALS products.",
  alternates: {
    canonical: "/checkout",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default async function CheckoutPage() {
  const [catalogue, settings] = await Promise.all([
    getStorefrontCatalogue(),
    getStorefrontBusinessSettings(),
  ]);

  const defaultEmail = process.env.CHECKOUT_TEST_EMAIL?.trim() ?? "";
  const summaryInbox =
    process.env.CHECKOUT_NOTIFICATION_EMAIL?.trim() ||
    process.env.CONTACT_FORM_TO_EMAIL?.trim() ||
    settings.email;

  return (
    <>
      <section
        aria-labelledby="checkout-heading"
        className="border-b border-forest/10 bg-cream-deep py-8 sm:py-10"
      >
        <div className="container-site">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
              <li>
                <Link href="/" className="transition-colors hover:text-forest">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" strokeWidth={1.75} />
              </li>
              <li>
                <Link
                  href="/cart"
                  className="transition-colors hover:text-forest"
                >
                  Cart
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" strokeWidth={1.75} />
              </li>
              <li aria-current="page" className="font-medium text-forest-deep">
                Checkout
              </li>
            </ol>
          </nav>
          <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-gold-dark">
            Checkout
          </p>
          <h1
            id="checkout-heading"
            className="mt-1.5 max-w-2xl text-display-md text-forest-deep"
          >
            Review &amp; Submit Your Order Request
          </h1>
          <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
            Enter your delivery details to see the final checkout price. We
            calculate the total from the live catalogue and email the order
            details to our team — no online payment is collected.
          </p>
        </div>
      </section>

      <section className="bg-cream py-section">
        <div className="container-site">
          <CheckoutForm
            products={catalogue.products}
            defaultEmail={defaultEmail}
            summaryInbox={summaryInbox}
            whatsappNumber={settings.whatsappNumber}
          />
        </div>
      </section>
    </>
  );
}
