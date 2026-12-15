import type { Metadata } from "next";

import { HomepageContentForm } from "@/components/admin/HomepageContentForm";
import { requireAdmin } from "@/lib/auth/admin";
import { getAdminHomepageContent, getAdminProducts } from "@/lib/data/admin";
import { isCloudinaryConfigured } from "@/lib/env";

export const metadata: Metadata = {
  title: "Homepage Content",
};

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  await requireAdmin();
  const [content, products] = await Promise.all([
    getAdminHomepageContent(),
    getAdminProducts(),
  ]);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
          CMS Editor
        </p>
        <h1 className="mt-2 font-display text-3xl font-medium text-forest-deep">
          Homepage Content
        </h1>
      </header>

      <HomepageContentForm
        initialContent={content}
        products={products}
        cloudinaryReady={isCloudinaryConfigured()}
      />
    </div>
  );
}
