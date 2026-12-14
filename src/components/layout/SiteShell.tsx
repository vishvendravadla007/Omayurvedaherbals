import type { ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/motion/MotionProvider";

/**
 * Public-site chrome. Kept separate from the root layout so the admin
 * dashboard renders without customer navigation or footer.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MotionProvider>
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[120] -translate-y-24 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-label text-cream transition-transform duration-200 focus-visible:translate-y-0"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">{children}</main>

      <Footer />
    </MotionProvider>
  );
}
