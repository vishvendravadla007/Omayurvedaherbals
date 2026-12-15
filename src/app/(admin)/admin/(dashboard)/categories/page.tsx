import type { Metadata } from "next";

import { CategoryManager } from "@/components/admin/CategoryManager";
import { requireAdmin } from "@/lib/auth/admin";
import { getAdminCategories } from "@/lib/data/admin";
import { isCloudinaryConfigured } from "@/lib/env";

export const metadata: Metadata = {
  title: "Categories",
};

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  await requireAdmin();
  const categories = await getAdminCategories();

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
          Catalogue Structure
        </p>
        <h1 className="mt-2 font-display text-3xl font-medium text-forest-deep">
          Product Categories
        </h1>
      </header>

      <CategoryManager
        categories={categories}
        cloudinaryReady={isCloudinaryConfigured()}
      />
    </div>
  );
}
