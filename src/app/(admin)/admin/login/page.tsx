import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { redirect } from "next/navigation";

import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { BotanicalBranch } from "@/components/brand/Botanical";
import { Logo } from "@/components/brand/Logo";
import { Alert, AlertDescription, AlertTitle } from "@/components/shadcn/alert";
import { getAdminSession } from "@/lib/auth/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: {
    index: false,
    follow: false,
  },
};

const loginErrors: Record<string, { title: string; description: string }> = {
  forbidden: {
    title: "Administrator access required",
    description:
      "That account is signed in but does not have the administrator role. Use an authorized account or ask the project owner to grant access.",
  },
  "session-expired": {
    title: "Session expired",
    description: "Sign in again to continue to the admin dashboard.",
  },
  session: {
    title: "Session check failed",
    description:
      "The administrator profile could not be verified. Please try signing in again.",
  },
  "not-configured": {
    title: "Supabase is not configured",
    description:
      "Add the Supabase URL, anon key and service-role key to the environment, then run the database migrations.",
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

  return (
    <main
      id="admin-content"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-cream px-4 py-12 sm:px-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-32 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(183,154,98,0.18),transparent_68%)]" />
        <div className="absolute -bottom-40 -left-24 size-[30rem] rounded-full bg-sage/25 blur-3xl" />
        <div className="absolute right-[-6%] top-[18%] hidden h-[68%] w-[34%] text-forest opacity-[0.045] lg:block">
          <BotanicalBranch className="h-full w-full" />
        </div>
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <section className="order-2 lg:order-1">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-forest-deep/75 transition-colors hover:text-gold-dark"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to the website
          </Link>

          <div className="mt-10 inline-flex">
            <Logo linked={false} size="lg" />
          </div>

          <p className="mt-8 flex items-center gap-2 text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-gold-dark">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Administrator access
          </p>
          <h1 className="mt-4 max-w-xl text-display-xs text-forest-deep sm:text-display-sm">
            The quiet{" "}
            <span className="font-accent-italic text-gold-dark">
              control room.
            </span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-[1.9] text-muted-foreground">
            Sign in to manage the Omayurveda Herbals catalogue, enquiries and
            website content. Every admin route is protected on the server.
          </p>

          <div className="mt-8 grid max-w-md gap-3 border-t border-border pt-6 text-[0.6875rem] leading-relaxed text-muted-foreground sm:grid-cols-2">
            <p>
              <span className="block font-semibold uppercase tracking-[0.16em] text-forest-deep">
                Protected by RLS
              </span>
              Public visitors can only read published content.
            </p>
            <p>
              <span className="block font-semibold uppercase tracking-[0.16em] text-forest-deep">
                Role checked
              </span>
              The profile role is verified on every request.
            </p>
          </div>
        </section>

        <section className="order-1 rounded-[1.75rem] border border-border/80 bg-card p-6 shadow-[0_35px_90px_-56px_rgba(43,74,54,0.5)] sm:p-8 lg:order-2">
          <div className="border-b border-border pb-6">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Admin portal
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight text-forest-deep">
              Welcome back.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Use the administrator account created in your Supabase project.
            </p>
          </div>

          <div className="mt-6 space-y-4">
            {!configured ? (
              <Alert variant="warning">
                <AlertTitle>Supabase credentials missing</AlertTitle>
                <AlertDescription>
                  Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
                  <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
                  <code>.env.local</code> to enable sign-in. The public website
                  continues to work without them.
                </AlertDescription>
              </Alert>
            ) : null}

            {alert ? (
              <Alert variant="destructive">
                <AlertTitle>{alert.title}</AlertTitle>
                <AlertDescription>{alert.description}</AlertDescription>
              </Alert>
            ) : null}
          </div>

          <div className="mt-5">
            <AdminLoginForm configured={configured} />
          </div>
        </section>
      </div>
    </main>
  );
}
