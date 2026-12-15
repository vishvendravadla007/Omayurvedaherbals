import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductForm } from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/auth/admin";
import { getAdminCategories, getAdminProductById } from "@/lib/data/admin";
import { isCloudinaryConfigured } from "@/lib/env";

export const metadata: Metadata = {
  title: "Edit Product",
};

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const [product, categories] = await Promise.all([
    getAdminProductById(id),
    getAdminCategories(),
  ]);

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
          Catalogue Manager
        </p>
        <h1 className="mt-2 font-display text-3xl font-medium text-forest-deep">
          Edit: {product.name}
        </h1>
      </header>

      <ProductForm
        product={product}
        categories={categories}
        cloudinaryReady={isCloudinaryConfigured()}
      />
    </div>
  );
}
