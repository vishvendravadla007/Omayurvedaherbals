import type { Metadata } from "next";

import { AdminForgotPasswordForm } from "@/components/admin/AdminForgotPasswordForm";
import { Logo } from "@/components/brand/Logo";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Reset administrator password",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function AdminForgotPasswordPage() {
  const configured = isSupabaseConfigured();

  return (
    <main
      id="admin-content"
      className="flex min-h-[100svh] items-center justify-center bg-cream px-4 py-12 sm:px-6"
    >
      <div className="w-full max-w-md rounded-2xl border border-forest/15 bg-card p-6 shadow-sm sm:p-8">
        <div className="mb-6">
          <Logo linked={false} size="md" />
          <h1 className="mt-5 font-display text-2xl font-medium text-forest-deep">
            Reset administrator password
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Enter your administrator email address and we will send a recovery
            link via Supabase Authentication.
          </p>
        </div>

        <AdminForgotPasswordForm configured={configured} />
      </div>
    </main>
  );
}
