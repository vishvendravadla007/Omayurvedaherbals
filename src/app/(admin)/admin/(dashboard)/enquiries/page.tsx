import type { Metadata } from "next";

import { EnquiriesManager } from "@/components/admin/EnquiriesManager";
import { requireAdmin } from "@/lib/auth/admin";
import { getAdminEnquiries } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: "Customer Enquiries",
};

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const enquiries = await getAdminEnquiries();

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
          Customer Support & Orders
        </p>
        <h1 className="mt-2 font-display text-3xl font-medium text-forest-deep">
          Customer Enquiries ({enquiries.length})
        </h1>
      </header>

      <EnquiriesManager
        enquiries={enquiries}
        initialStatusFilter={params.status ?? "all"}
      />
    </div>
  );
}
