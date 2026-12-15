import type { Metadata } from "next";

import { OffersManager } from "@/components/admin/OffersManager";
import { requireAdmin } from "@/lib/auth/admin";
import { getAdminOffers, getAdminProducts } from "@/lib/data/admin";
import { isCloudinaryConfigured } from "@/lib/env";

export const metadata: Metadata = {
  title: "Offers & Promotions",
};

export const dynamic = "force-dynamic";

export default async function AdminOffersPage() {
  await requireAdmin();
  const [offers, products] = await Promise.all([
    getAdminOffers(),
    getAdminProducts(),
  ]);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
          Promotions
        </p>
        <h1 className="mt-2 font-display text-3xl font-medium text-forest-deep">
          Offers & Promotions
        </h1>
      </header>

      <OffersManager
        offers={offers}
        products={products}
        cloudinaryReady={isCloudinaryConfigured()}
      />
    </div>
  );
}
