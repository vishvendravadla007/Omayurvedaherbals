import type { Metadata } from "next";

import { ProductsTable } from "@/components/admin/ProductsTable";
import { requireAdmin } from "@/lib/auth/admin";
import { getAdminCategories, getAdminProducts } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: "Products",
};

export const dynamic = "force-dynamic";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const [products, categories] = await Promise.all([
    getAdminProducts(),
    getAdminCategories(),
  ]);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
          Catalogue Manager
        </p>
        <h1 className="mt-2 font-display text-3xl font-medium text-forest-deep">
          Products ({products.length})
        </h1>
      </header>

      <ProductsTable
        products={products}
        categories={categories}
        initialStatusFilter={params.status === "published" ? "published" : "all"}
      />
    </div>
  );
}
