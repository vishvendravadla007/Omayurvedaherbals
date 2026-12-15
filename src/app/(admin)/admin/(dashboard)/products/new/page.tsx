import type { Metadata } from "next";

import { ProductForm } from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/auth/admin";
import { getAdminCategories } from "@/lib/data/admin";
import { isCloudinaryConfigured } from "@/lib/env";

export const metadata: Metadata = {
  title: "Add Product",
};

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  await requireAdmin();
  const categories = await getAdminCategories();

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
          Catalogue Manager
        </p>
        <h1 className="mt-2 font-display text-3xl font-medium text-forest-deep">
          Add Product
        </h1>
      </header>

      <ProductForm
        product={null}
        categories={categories}
        cloudinaryReady={isCloudinaryConfigured()}
      />
    </div>
  );
}
