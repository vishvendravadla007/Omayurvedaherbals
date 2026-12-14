import Link from "next/link";
import { LogOut } from "lucide-react";

import { AdminNav } from "@/components/admin/AdminNav";
import { Logo } from "@/components/brand/Logo";
import { Badge } from "@/components/shadcn/badge";
import { Button } from "@/components/shadcn/button";
import { signOutAction } from "@/lib/auth/actions";
import type { AdminProfile } from "@/lib/auth/admin";

function displayName(profile: AdminProfile) {
  return profile.full_name?.trim() || profile.email || "Administrator";
}

export function AdminShell({
  profile,
  children,
}: {
  profile: AdminProfile;
  children: React.ReactNode;
}) {
  const name = displayName(profile);
  const initial = name.charAt(0).toUpperCase();

  return (
    <div className="min-h-[100svh] bg-cream-deep">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/92 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-[112rem] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/admin"
            className="inline-flex shrink-0 items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Admin overview"
          >
            <Logo linked={false} size="sm" />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Badge variant="gold" className="hidden sm:inline-flex">
              Admin
            </Badge>
            <div className="hidden text-right sm:block">
              <p className="max-w-[14rem] truncate text-xs font-semibold text-forest-deep">
                {name}
              </p>
              <p className="max-w-[14rem] truncate text-[0.625rem] text-muted-foreground">
                {profile.email ?? "Administrator account"}
              </p>
            </div>
            <span
              className="flex size-9 items-center justify-center rounded-full bg-forest font-display text-lg text-cream sm:hidden"
              aria-hidden="true"
            >
              {initial}
            </span>
            <form action={signOutAction}>
              <Button type="submit" variant="ghost" size="sm">
                <LogOut className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline">Sign out</span>
                <span className="sr-only sm:hidden">Sign out</span>
              </Button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[112rem] gap-8 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24 rounded-2xl border border-border/80 bg-background p-4 shadow-[0_20px_60px_-50px_rgba(43,74,54,0.4)]">
            <AdminNav />
            <div className="mt-8 border-t border-border pt-4">
              <Link
                href="/"
                className="px-3 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-forest-deep transition-colors hover:text-gold-dark"
              >
                View website
              </Link>
            </div>
          </div>
        </aside>

        <main id="admin-content" className="min-w-0 flex-1">
          <div className="mb-6 rounded-2xl border border-border/80 bg-background p-2 lg:hidden">
            <AdminNav />
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
