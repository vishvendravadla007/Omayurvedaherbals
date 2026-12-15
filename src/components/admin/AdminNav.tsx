"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FolderTree,
  LayoutDashboard,
  MessageSquareText,
  Package,
  Percent,
  Settings,
  Sparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";

const storeItems = [
  {
    label: "Overview",
    href: "/admin",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    label: "Products",
    href: "/admin/products",
    icon: Package,
    exact: false,
  },
  {
    label: "Categories",
    href: "/admin/categories",
    icon: FolderTree,
    exact: false,
  },
  {
    label: "Offers & Promotions",
    href: "/admin/offers",
    icon: Percent,
    exact: false,
  },
  {
    label: "Enquiries",
    href: "/admin/enquiries",
    icon: MessageSquareText,
    exact: false,
  },
] as const;

const siteItems = [
  {
    label: "Homepage Content",
    href: "/admin/content",
    icon: Sparkles,
    exact: false,
  },
  {
    label: "Business Info",
    href: "/admin/settings",
    icon: Settings,
    exact: false,
  },
] as const;

export function AdminNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  const renderGroup = (
    title: string,
    items: ReadonlyArray<{
      label: string;
      href: string;
      icon: typeof LayoutDashboard;
      exact: boolean;
    }>,
  ) => (
    <div>
      <p className="px-3 text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        {title}
      </p>
      <ul className="mt-2.5 space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = item.exact
            ? pathname === item.href || pathname === "/"
            : pathname === item.href ||
              pathname.startsWith(`${item.href}/`) ||
              pathname === item.href.replace(/^\/admin/, "");

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-forest text-white shadow-sm"
                    : "text-forest-deep/85 hover:bg-secondary hover:text-forest-deep",
                )}
              >
                <Icon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <nav aria-label="Admin navigation" className="space-y-6">
      {renderGroup("Store & Catalogue", storeItems)}
      {renderGroup("Website & Brand", siteItems)}
    </nav>
  );
}
