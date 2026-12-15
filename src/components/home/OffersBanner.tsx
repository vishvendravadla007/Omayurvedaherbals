import Image from "next/image";
import Link from "next/link";
import { Tag } from "lucide-react";

import type { StorefrontActiveOffer } from "@/lib/data/storefront";

export function OffersBanner({
  offers,
  bannerText,
}: {
  offers: StorefrontActiveOffer[];
  bannerText?: string;
}) {
  const cleanText = bannerText?.trim();
  if (offers.length === 0 && !cleanText) {
    return null;
  }

  const leadOffer = offers[0];
  const primaryProductHref =
    leadOffer && leadOffer.productSlugs.length === 1
      ? `/products/${leadOffer.productSlugs[0]}`
      : "/products";

  return (
    <section
      aria-label="Current promotions and offers"
      className="border-b border-forest/10 bg-[#355B43] text-white"
    >
      <div className="container-site py-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3 sm:items-center">
            {leadOffer?.bannerUrl ? (
              <div className="relative hidden size-10 shrink-0 overflow-hidden rounded-md bg-white/10 sm:block">
                <Image
                  src={leadOffer.bannerUrl}
                  alt={leadOffer.title}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
            ) : (
              <Tag className="mt-0.5 size-4 shrink-0 text-[#E5D3A3] sm:mt-0" aria-hidden="true" />
            )}
            <div className="text-sm">
              {leadOffer ? (
                <p>
                  <span className="font-semibold text-[#F4E7C3]">
                    {leadOffer.title}
                    {leadOffer.discountPercentage !== null
                      ? ` — ${leadOffer.discountPercentage}% Off`
                      : leadOffer.promoPrice !== null
                        ? ` — Special Price ₹${leadOffer.promoPrice.toLocaleString("en-IN")}`
                        : ""}
                    :
                  </span>{" "}
                  <span className="text-white/90">
                    {leadOffer.description || cleanText || "Available now across selected products."}
                  </span>
                </p>
              ) : (
                <p className="text-white/95">{cleanText}</p>
              )}
            </div>
          </div>

          <Link
            href={primaryProductHref}
            className="inline-flex w-fit shrink-0 items-center rounded-md border border-[#E5D3A3]/45 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white/20"
          >
            View Offer
          </Link>
        </div>
      </div>
    </section>
  );
}
