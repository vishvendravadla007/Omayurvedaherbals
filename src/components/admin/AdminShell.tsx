"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, LogOut, Menu, X } from "lucide-react";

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
  publicSiteHref = "/",
  children,
}: {
  profile: AdminProfile;
  publicSiteHref?: string;
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const name = displayName(profile);
  const initial = name.charAt(0).toUpperCase();

  return (
    <div className="min-h-[100svh] bg-[#FAF8F1]">
      <header className="sticky top-0 z-40 border-b border-forest/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[112rem] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-forest/15 bg-[#FAF8F1] text-forest-deep transition-colors hover:bg-secondary lg:hidden"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>

            <Link
              href="/admin"
              className="inline-flex shrink-0 items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Admin overview"
            >
              <Logo linked={false} size="sm" />
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Badge variant="gold" className="hidden sm:inline-flex">
              Admin Portal
            </Badge>
            <div className="hidden text-right sm:block">
              <p className="max-w-[14rem] truncate text-xs font-semibold text-forest-deep">
                {name}
              </p>
              <p className="max-w-[14rem] truncate text-[0.6875rem] text-muted-foreground">
                {profile.email ?? "Administrator account"}
              </p>
            </div>
            <span
              className="flex size-9 items-center justify-center rounded-full bg-forest font-display text-base text-white sm:hidden"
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

      {mobileMenuOpen ? (
        <div className="border-b border-forest/10 bg-white px-4 py-5 shadow-sm lg:hidden">
          <AdminNav onNavigate={() => setMobileMenuOpen(false)} />
          <div className="mt-5 border-t border-border pt-4">
            <a
              href={publicSiteHref}
              className="inline-flex items-center gap-1.5 px-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest-deep transition-colors hover:text-gold-dark"
            >
              View Customer Website
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : null}

      <div className="mx-auto flex w-full max-w-[112rem] gap-7 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24 rounded-2xl border border-forest/10 bg-white p-4 shadow-sm">
            <AdminNav />
            <div className="mt-6 border-t border-border pt-4">
              <a
                href={publicSiteHref}
                className="inline-flex items-center gap-1.5 px-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest-deep transition-colors hover:text-gold-dark"
              >
                View Customer Website
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>

        <main id="admin-content" className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
