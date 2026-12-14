"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FolderTree,
  LayoutDashboard,
  MessageSquareText,
  Package,
  Settings,
  Sparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";

const activeItems = [
  {
    label: "Overview",
    href: "/admin",
    icon: LayoutDashboard,
  },
] as const;

const plannedItems = [
  { label: "Products", icon: Package },
  { label: "Categories", icon: FolderTree },
  { label: "Enquiries", icon: MessageSquareText },
  { label: "Website content", icon: Sparkles },
  { label: "Settings", icon: Settings },
] as const;

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin navigation" className="space-y-7">
      <div>
        <p className="px-3 text-[0.5625rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
          Dashboard
        </p>
        <ul className="mt-3 space-y-1">
          {activeItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-forest text-cream shadow-[0_10px_30px_-22px_rgba(43,74,54,0.8)]"
                      : "text-forest-deep/80 hover:bg-secondary hover:text-forest-deep",
                  )}
                >
                  <Icon className="size-4" strokeWidth={1.7} aria-hidden="true" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <p className="px-3 text-[0.5625rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
          Next phase
        </p>
        <ul className="mt-3 space-y-1">
          {plannedItems.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.label}>
                <span
                  className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground/70"
                  aria-disabled="true"
                  title={`${item.label} management arrives in the next phase`}
                >
                  <Icon className="size-4" strokeWidth={1.7} aria-hidden="true" />
                  {item.label}
                  <span className="ml-auto rounded-full border border-border px-2 py-0.5 text-[0.5rem] font-semibold uppercase tracking-[0.14em]">
                    Soon
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
