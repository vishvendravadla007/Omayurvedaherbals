import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  MessageSquareText,
  Package,
  Percent,
  Plus,
} from "lucide-react";

import { Badge } from "@/components/shadcn/badge";
import { Button } from "@/components/shadcn/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/shadcn/card";
import { requireAdmin } from "@/lib/auth/admin";
import { getAdminOverviewData } from "@/lib/data/admin";
import { getPublicSiteOrigin } from "@/lib/domains";

export const metadata: Metadata = {
  title: "Overview",
};

export const dynamic = "force-dynamic";

function formatTimestamp(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

export default async function AdminOverviewPage() {
  const { profile } = await requireAdmin();
  const overview = await getAdminOverviewData();
  const publicOrigin = getPublicSiteOrigin();

  const statCards = [
    {
      label: "Total Products",
      value: overview.totalProducts,
      detail: "Across all catalogue categories",
      href: "/admin/products",
      icon: Package,
      accent: "bg-forest/10 text-forest-deep",
    },
    {
      label: "Active Products",
      value: overview.activeProducts,
      detail: "Published on customer storefront",
      href: "/admin/products?status=published",
      icon: CheckCircle2,
      accent: "bg-sage/20 text-forest-deep",
    },
    {
      label: "Out of Stock",
      value: overview.outOfStockProducts,
      detail: "Marked unavailable for ordering",
      href: "/admin/products",
      icon: AlertTriangle,
      accent: "bg-amber-100 text-amber-800",
    },
    {
      label: "Active Promotions",
      value: overview.activePromotions,
      detail: "Within valid active date window",
      href: "/admin/offers",
      icon: Percent,
      accent: "bg-gold/20 text-gold-dark",
    },
    {
      label: "New Enquiries",
      value: overview.newEnquiries,
      detail: `${overview.totalEnquiries} total enquiries recorded`,
      href: "/admin/enquiries?status=new",
      icon: MessageSquareText,
      accent: "bg-forest/10 text-forest-deep",
    },
  ];

  const maxCategoryCount = Math.max(
    1,
    ...overview.categoryBreakdown.map((item) => item.count),
  );
  const maxEnquiryCount = Math.max(
    1,
    ...overview.enquiryStatusBreakdown.map((item) => item.count),
  );

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            OM AYURVEDA HERBALS · Admin Portal
          </p>
          <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-forest-deep sm:text-4xl">
            Store Overview
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Welcome back{profile.full_name ? `, ${profile.full_name}` : ""}. Manage
            products, pricing, promotional offers, website copy, enquiries, and
            business settings from one shared database.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button asChild size="sm">
            <Link href="/admin/products/new">
              <Plus className="size-4" aria-hidden="true" />
              Add Product
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a href={publicOrigin}>
              View Website
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </header>

      <section
        aria-label="Key store metrics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5"
      >
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.label} href={card.href} className="group block">
              <Card className="h-full border-forest/10 bg-white transition-colors group-hover:border-forest/35">
                <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
                  <CardDescription className="text-xs font-semibold uppercase tracking-[0.12em] text-forest-deep/75">
                    {card.label}
                  </CardDescription>
                  <span
                    className={`flex size-9 items-center justify-center rounded-xl ${card.accent}`}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                </CardHeader>
                <CardContent>
                  <p className="font-display text-3xl font-medium text-forest-deep">
                    {card.value}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{card.detail}</p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-forest/10 bg-white">
          <CardHeader>
            <CardTitle className="text-lg">Products by Category</CardTitle>
            <CardDescription>
              Live distribution across published and draft formulations.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {overview.categoryBreakdown.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No categories found in the database yet.
              </p>
            ) : (
              overview.categoryBreakdown.map((item) => {
                const widthPct = Math.round((item.count / maxCategoryCount) * 100);
                return (
                  <div key={item.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-forest-deep">
                        {item.name}
                      </span>
                      <span className="tabular-nums text-xs font-semibold text-muted-foreground">
                        {item.count}
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-cream">
                      <div
                        className="h-full rounded-full bg-forest transition-all"
                        style={{ width: `${Math.max(widthPct, item.count > 0 ? 8 : 0)}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>

        <Card className="border-forest/10 bg-white">
          <CardHeader>
            <CardTitle className="text-lg">Customer Enquiries Pipeline</CardTitle>
            <CardDescription>
              Enquiries submitted through the website enquiry form.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {overview.enquiryStatusBreakdown.map((item) => {
              const widthPct = Math.round((item.count / maxEnquiryCount) * 100);
              return (
                <div key={item.status} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-forest-deep">
                      {item.label}
                    </span>
                    <span className="tabular-nums text-xs font-semibold text-muted-foreground">
                      {item.count}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-cream">
                    <div
                      className="h-full rounded-full bg-sage transition-all"
                      style={{ width: `${Math.max(widthPct, item.count > 0 ? 8 : 0)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <Card className="border-forest/10 bg-white">
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div>
            <CardTitle className="text-lg">Recent Admin Activity</CardTitle>
            <CardDescription>
              Audit log of sign-ins, catalogue edits, offers, and settings updates.
            </CardDescription>
          </div>
          <Activity className="size-5 text-forest/60" aria-hidden="true" />
        </CardHeader>
        <CardContent>
          {overview.recentActivity.length === 0 ? (
            <p className="py-4 text-sm text-muted-foreground">
              No administrative actions recorded yet. Changes you make across the
              portal will appear here automatically.
            </p>
          ) : (
            <ul className="divide-y divide-border/70">
              {overview.recentActivity.map((log) => (
                <li
                  key={log.id}
                  className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="font-mono text-[0.6875rem]">
                      {log.action}
                    </Badge>
                    <span className="text-sm font-medium text-forest-deep">
                      {log.entity_type}
                    </span>
                    {log.actor?.email ? (
                      <span className="text-xs text-muted-foreground">
                        by {log.actor.full_name || log.actor.email}
                      </span>
                    ) : null}
                  </div>
                  <time className="text-xs text-muted-foreground">
                    {formatTimestamp(log.created_at)}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
