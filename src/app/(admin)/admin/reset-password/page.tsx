import type { Metadata } from "next";

import { AdminResetPasswordForm } from "@/components/admin/AdminResetPasswordForm";
import { Logo } from "@/components/brand/Logo";
import { getAdminSession } from "@/lib/auth/admin";

export const metadata: Metadata = {
  title: "Choose new password",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminResetPasswordPage() {
  const session = await getAdminSession();
  const hasSession = session.status === "authenticated";

  return (
    <main
      id="admin-content"
      className="flex min-h-[100svh] items-center justify-center bg-cream px-4 py-12 sm:px-6"
    >
      <div className="w-full max-w-md rounded-2xl border border-forest/15 bg-card p-6 shadow-sm sm:p-8">
        <div className="mb-6">
          <Logo linked={false} size="md" />
          <h1 className="mt-5 font-display text-2xl font-medium text-forest-deep">
            Set a new password
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Choose a strong password for your OM AYURVEDA HERBALS administrator
            account.
          </p>
        </div>

        <AdminResetPasswordForm hasSession={hasSession} />
      </div>
    </main>
  );
}
