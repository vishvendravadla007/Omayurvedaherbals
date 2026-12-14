import type { ReactNode } from "react";

import { SiteShell } from "@/components/layout/SiteShell";

/**
 * Customer-facing route group. The URL paths are unchanged: `/products`,
 * `/about`, `/contact` and so on continue to resolve exactly as before.
 */
export default function CustomerSiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <SiteShell>{children}</SiteShell>;
}
