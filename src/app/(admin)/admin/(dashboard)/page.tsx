import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  CircleDashed,
  Cloud,
  Database,
  MessageCircle,
  Package,
} from "lucide-react";

import { Badge } from "@/components/shadcn/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/shadcn/card";
import { requireAdmin } from "@/lib/auth/admin";
import { isCloudinaryConfigured } from "@/lib/env";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isWhatsAppConfigured } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Overview",
};

const nextPhase = [
  {
    title: "Product management",
    description:
      "Create, edit, publish and archive products, with Cloudinary image uploads and validation.",
    icon: Package,
  },
  {
    title: "Categories & content",
    description:
      "Maintain categories, homepage and About copy, policies, testimonials and site settings.",
    icon: Database,
  },
  {
    title: "Enquiries",
    description:
      "Review contact-form and product enquiries, update their status and keep an activity log.",
    icon: MessageCircle,
  },
];

export default async function AdminOverviewPage() {
  const { profile } = await requireAdmin();

  const readiness = [
    {
      label: "Supabase authentication",
      description: "Session and role verification are active.",
      ready: isSupabaseConfigured(),
      icon: Database,
    },
    {
      label: "Cloudinary storage",
      description: "Product image upload credentials.",
      ready: isCloudinaryConfigured(),
      icon: Cloud,
    },
    {
      label: "WhatsApp enquiries",
      description: "Public enquiry links and prefilled messages.",
      ready: isWhatsAppConfigured(),
      icon: MessageCircle,
    },
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-gold-dark">
            Phase 1 · Foundation
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight tracking-[-0.02em] text-forest-deep sm:text-5xl">
            Dashboard
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Welcome back{profile.full_name ? `, ${profile.full_name}` : ""}. The
            secure platform is in place; catalogue management is the next
            delivery phase.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-forest-deep transition-colors hover:border-primary/40 hover:bg-secondary"
        >
          View website
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </header>

      <section
        aria-labelledby="readiness-heading"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        <h2 id="readiness-heading" className="sr-only">
          Platform readiness
        </h2>
        {readiness.map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.label}>
              <CardHeader className="flex-row items-start justify-between gap-4 space-y-0 pb-4">
                <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-forest-deep">
                  <Icon className="size-4" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <Badge variant={item.ready ? "success" : "outline"}>
                  {item.ready ? "Ready" : "Awaiting config"}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-1.5">
                <h3 className="font-display text-xl leading-tight text-forest-deep">
                  {item.label}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-gold-dark">
              Next phase
            </p>
            <CardTitle>Content management</CardTitle>
            <CardDescription>
              These modules are planned and intentionally not presented as
              working features yet.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-border/80">
              {nextPhase.map((item) => {
                const Icon = item.icon;

                return (
                  <li
                    key={item.title}
                    className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-secondary/60 text-forest-deep">
                      <Icon
                        className="size-4"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-forest-deep">
                          {item.title}
                        </h3>
                        <Badge variant="outline">Planned</Badge>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Foundation checklist</CardTitle>
            <CardDescription>
              Verified infrastructure, not sample business data.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {[
                {
                  label: "Server-side route protection",
                  description: "Middleware + protected layout",
                  complete: true,
                },
                {
                  label: "Database migrations prepared",
                  description: "Tables, indexes and RLS policies",
                  complete: true,
                },
                {
                  label: "Typed Supabase clients",
                  description: "Browser, server and service-role",
                  complete: true,
                },
                {
                  label: "Cloudinary upload layer",
                  description: isCloudinaryConfigured()
                    ? "Configured"
                    : "Credentials pending",
                  complete: isCloudinaryConfigured(),
                },
              ].map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  {item.complete ? (
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-success"
                      aria-hidden="true"
                    />
                  ) : (
                    <CircleDashed
                      className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <p className="text-sm font-medium text-forest-deep">
                      {item.label}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl bg-secondary/70 px-3.5 py-3 text-[0.6875rem] leading-relaxed text-muted-foreground">
              To create the first administrator, add a user in Supabase Auth,
              then set that profile&apos;s role to <code>admin</code>. The SQL
              helper is documented in <code>docs/DATABASE.md</code>.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
