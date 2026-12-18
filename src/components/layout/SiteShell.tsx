import type { ReactNode } from "react";

import { CartProvider } from "@/components/cart/CartProvider";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { getStorefrontBusinessSettings } from "@/lib/data/storefront";

/**
 * Public-site chrome. Kept separate from the root layout so the admin
 * portal renders without customer navigation or footer.
 */
export async function SiteShell({ children }: { children: ReactNode }) {
  const settings = await getStorefrontBusinessSettings();

  return (
    <CartProvider>
      <MotionProvider>
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[120] -translate-y-24 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-label text-cream transition-transform duration-200 focus-visible:translate-y-0"
        >
          Skip to content
        </a>

        <Navbar
          businessName={settings.businessName}
          logoUrl={settings.logoUrl}
          whatsappNumber={settings.whatsappNumber}
          phoneDisplay={settings.phoneDisplay}
        />

        <main id="main-content">{children}</main>

        <Footer settings={settings} />
      </MotionProvider>
    </CartProvider>
  );
}
