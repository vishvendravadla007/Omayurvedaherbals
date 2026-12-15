import type { Metadata } from "next";

import { BusinessSettingsForm } from "@/components/admin/BusinessSettingsForm";
import { requireAdmin } from "@/lib/auth/admin";
import { getAdminBusinessSettings } from "@/lib/data/admin";
import { isCloudinaryConfigured } from "@/lib/env";

export const metadata: Metadata = {
  title: "Business Information",
};

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  await requireAdmin();
  const settings = await getAdminBusinessSettings();

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
          Brand Settings
        </p>
        <h1 className="mt-2 font-display text-3xl font-medium text-forest-deep">
          Business Information
        </h1>
      </header>

      <BusinessSettingsForm
        initialSettings={settings}
        cloudinaryReady={isCloudinaryConfigured()}
      />
    </div>
  );
}
