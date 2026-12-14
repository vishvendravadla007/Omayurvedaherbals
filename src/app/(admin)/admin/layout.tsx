import type { Metadata } from "next";
import type { ReactNode } from "react";

import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: {
    default: "Admin",
    template: `%s | Admin | ${siteConfig.name}`,
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <a
        href="#admin-content"
        className="fixed left-4 top-4 z-[140] -translate-y-24 rounded-full bg-forest px-5 py-3 text-[0.6875rem] font-semibold uppercase tracking-label text-cream transition-transform duration-300 focus-visible:translate-y-0"
      >
        Skip to admin content
      </a>
      {children}
    </>
  );
}
