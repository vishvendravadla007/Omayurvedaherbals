import type { ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

/**
 * Public-site chrome. Kept separate from the root layout so the admin
 * dashboard can render without the customer navigation and footer.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MotionProvider>
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[120] -translate-y-24 rounded-full bg-forest px-5 py-3 text-[0.6875rem] font-semibold uppercase tracking-label text-cream transition-transform duration-300 focus-visible:translate-y-0"
      >
        Skip to content
      </a>

      <GrainOverlay />
      <ScrollProgress />
      <Navbar />

      <main id="main-content">{children}</main>

      <Footer />
    </MotionProvider>
  );
}
