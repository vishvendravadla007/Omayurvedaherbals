import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { redirect } from "next/navigation";

import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { Logo } from "@/components/brand/Logo";
import { Alert, AlertDescription, AlertTitle } from "@/components/shadcn/alert";
import { getAdminSession } from "@/lib/auth/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: {
    index: false,
    follow: false,
  },
};

const loginErrors: Record<string, { title: string; description: string }> = {
  forbidden: {
    title: "Administrator access required",
    description:
      "That account is signed in but does not have the administrator role. Use an authorized administrator account.",
  },
  "session-expired": {
    title: "Session expired",
    description: "Sign in again to continue to the admin portal.",
  },
  session: {
    title: "Session check failed",
    description:
      "Your administrator profile could not be verified. Please try signing in again.",
  },
  "not-configured": {
    title: "Supabase credentials required",
    description:
      "Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local to enable administrator sign-in. The public website continues to work normally.",
  },
};

type AdminLoginPageProps = {
  searchParams: Promise<{ error?: string | string[] }>;
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({
  searchParams,
}: AdminLoginPageProps) {
  const session = await getAdminSession();

  if (session.status === "authenticated") {
    redirect("/admin");
  }

  const params = await searchParams;
  const errorKey = Array.isArray(params.error)
    ? params.error[0]
    : params.error;
  const alert = errorKey ? loginErrors[errorKey] : undefined;
  const configured = isSupabaseConfigured();
  const showUnconfiguredNotice = !configured && errorKey !== "not-configured";

  return (
    <main
      id="admin-content"
      className="flex min-h-[100svh] items-center bg-[#FAF8F1] px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <section className="order-2 lg:order-1">
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest-deep/80 transition-colors hover:text-forest"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Back to Website
            </Link>
          </div>

          <div className="mb-6">
            <Logo linked={false} size="lg" />
          </div>

          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            <ShieldCheck className="size-4" aria-hidden="true" />
            Store Administration
          </p>

          <h1 className="mt-3 max-w-lg font-display text-3xl font-medium tracking-tight text-forest-deep sm:text-4xl">
            OM AYURVEDA HERBALS Admin Portal
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Manage products, INR pricing, promotional offers, homepage content,
            customer enquiries, and verified business contact details from one
            shared database.
          </p>

          <div className="mt-8 grid max-w-md gap-4 border-t border-forest/15 pt-6 text-xs leading-relaxed text-muted-foreground sm:grid-cols-2">
            <div>
              <p className="font-semibold uppercase tracking-[0.14em] text-forest-deep">
                Server Protected
              </p>
              <p className="mt-1">
                Every admin page and API checks verified administrator role permissions.
              </p>
            </div>
            <div>
              <p className="font-semibold uppercase tracking-[0.14em] text-forest-deep">
                Single Source of Truth
              </p>
              <p className="mt-1">
                Published updates sync directly to the customer website.
              </p>
            </div>
          </div>
        </section>

        <section className="order-1 rounded-2xl border border-forest/15 bg-white p-6 shadow-sm sm:p-8 lg:order-2">
          <div className="border-b border-border pb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              Administrator Sign In
            </p>
            <h2 className="mt-2 font-display text-2xl font-medium text-forest-deep">
              Sign in to continue
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Enter your OM AYURVEDA HERBALS administrator email and password.
            </p>
          </div>

          {showUnconfiguredNotice || alert ? (
            <div className="mt-5 space-y-3">
              {showUnconfiguredNotice ? (
                <Alert variant="warning">
                  <AlertTitle>Supabase credentials required</AlertTitle>
                  <AlertDescription>
                    Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
                    <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
                    <code>.env.local</code> to enable sign-in.
                  </AlertDescription>
                </Alert>
              ) : null}

              {alert ? (
                <Alert variant={errorKey === "not-configured" ? "warning" : "destructive"}>
                  <AlertTitle>{alert.title}</AlertTitle>
                  <AlertDescription>{alert.description}</AlertDescription>
                </Alert>
              ) : null}
            </div>
          ) : null}

          <div className="mt-5">
            <AdminLoginForm configured={configured} />
          </div>
        </section>
      </div>
    </main>
  );
}
