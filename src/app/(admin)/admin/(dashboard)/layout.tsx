import { headers } from "next/headers";

import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/auth/admin";
import { getPublicSiteOrigin, isAdminHostRequest, isLocalHostname, normalizeHostname } from "@/lib/domains";

/**
 * Every route inside this group requires an authenticated administrator.
 * The check runs on the server before the page is rendered.
 */
export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [{ profile }, headerStore] = await Promise.all([
    requireAdmin(),
    headers(),
  ]);

  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host");
  const isProdAdminHost =
    isAdminHostRequest(host) && !isLocalHostname(normalizeHostname(host));

  return (
    <AdminShell
      profile={profile}
      publicSiteHref={isProdAdminHost ? getPublicSiteOrigin() : "/"}
    >
      {children}
    </AdminShell>
  );
}
