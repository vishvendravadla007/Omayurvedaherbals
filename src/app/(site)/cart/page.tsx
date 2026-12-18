import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { CartView } from "@/components/cart/CartView";
import {
  getStorefrontBusinessSettings,
  getStorefrontCatalogue,
} from "@/lib/data/storefront";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description:
    "Review the OM AYURVEDA HERBALS products in your cart and see your final price before checkout.",
  alternates: {
    canonical: "/cart",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default async function CartPage() {
  const [catalogue, settings] = await Promise.all([
    getStorefrontCatalogue(),
    getStorefrontBusinessSettings(),
  ]);

  return (
    <>
      <section
        aria-labelledby="cart-heading"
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
              <li aria-current="page" className="font-medium text-forest-deep">
                Cart
              </li>
            </ol>
          </nav>
          <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-gold-dark">
            Shopping Cart
          </p>
          <h1
            id="cart-heading"
            className="mt-1.5 max-w-2xl text-display-md text-forest-deep"
          >
            Review Your Cart
          </h1>
          <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
            Update quantities and check your final price before proceeding to
            checkout. Promotional prices from the current catalogue are applied
            automatically.
          </p>
        </div>
      </section>

      <section className="bg-cream py-section">
        <div className="container-site">
          <CartView
            products={catalogue.products}
            whatsappNumber={settings.whatsappNumber}
            businessName={settings.businessName}
          />
        </div>
      </section>
    </>
  );
}
