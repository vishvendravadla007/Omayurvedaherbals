import type { Metadata } from "next";

import { CatalogueCard } from "@/components/catalogue/CatalogueCard";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { catalogueContent } from "@/content/catalogue";

const productExample = catalogueContent.studies[0];

export const metadata: Metadata = {
  title: "Brand System",
  description:
    "Internal design system reference for Omayurveda Herbals.",
  robots: {
    index: false,
    follow: false,
  },
};

const palette = [
  {
    name: "Warm Ivory",
    token: "cream.DEFAULT",
    hex: "#FAF8F1",
    usage: "Primary page background",
    swatch: "bg-cream border border-forest/15",
    text: "text-ink",
  },
  {
    name: "Cream",
    token: "cream.deep",
    hex: "#F1EDE1",
    usage: "Secondary section surfaces & footer",
    swatch: "bg-cream-deep border border-forest/15",
    text: "text-ink",
  },
  {
    name: "Botanical Green",
    token: "forest.DEFAULT",
    hex: "#355B43",
    usage: "Primary brand buttons, links & headings",
    swatch: "bg-forest",
    text: "text-cream",
  },
  {
    name: "Sage Green",
    token: "sage.DEFAULT",
    hex: "#91A58A",
    usage: "Secondary botanical accent & product image stage",
    swatch: "bg-sage",
    text: "text-ink",
  },
  {
    name: "Muted Gold",
    token: "gold.DEFAULT",
    hex: "#B79A62",
    usage: "Subtle borders, active underlines & accents",
    swatch: "bg-gold",
    text: "text-ink",
  },
  {
    name: "Charcoal",
    token: "ink.DEFAULT",
    hex: "#292D29",
    usage: "Primary body text",
    swatch: "bg-ink",
    text: "text-cream",
  },
  {
    name: "White",
    token: "cream.light",
    hex: "#FFFFFF",
    usage: "Cards, form surfaces & clean panels",
    swatch: "bg-white border border-forest/15",
    text: "text-ink",
  },
];

export default function DesignSystemPage() {
  return (
    <div className="bg-cream py-12 sm:py-16">
      <div className="container-site space-y-14">
        <header className="max-w-2xl border-b border-forest/12 pb-8">
          <SectionLabel>Design System</SectionLabel>
          <h1 className="mt-3 text-display-md text-forest-deep">
            Omayurveda Herbals Brand System
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Shared palette, typography, and product card standards for the
            storefront and admin portal.
          </p>
        </header>

        <section aria-labelledby="palette-heading">
          <h2 id="palette-heading" className="text-display-xs text-forest-deep">
            Colour Palette
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {palette.map((color) => (
              <div
                key={color.token}
                className="overflow-hidden rounded-2xl border border-forest/12 bg-white"
              >
                <div className={`flex h-24 items-end p-4 ${color.swatch}`}>
                  <span className={`font-mono text-xs font-semibold ${color.text}`}>
                    {color.hex}
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-display text-lg text-forest-deep">
                    {color.name}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">{color.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="type-heading" className="space-y-6">
          <h2 id="type-heading" className="text-display-xs text-forest-deep">
            Typography &amp; Components
          </h2>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-5 rounded-2xl border border-forest/12 bg-white p-6 sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-label text-gold-dark">
                  Display · Playfair Display
                </p>
                <p className="mt-1 text-display-md text-forest-deep">
                  Nature’s Wisdom
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-label text-gold-dark">
                  Section Heading
                </p>
                <p className="mt-1 text-display-sm text-forest-deep">
                  Ayurvedic &amp; Herbal Wellness
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-label text-gold-dark">
                  Body · Inter
                </p>
                <p className="mt-1 text-base leading-relaxed text-ink-muted">
                  Clean, legible body copy designed for comfortable reading
                  across mobile and desktop screens.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-forest/10 pt-5">
                <ButtonLink href="/products" variant="forest" size="md" showArrow>
                  Shop Products
                </ButtonLink>
                <WhatsAppButton variant="outline" size="md" />
              </div>

              <div className="border-t border-forest/10 pt-5">
                <Logo size="md" linked={false} />
              </div>
            </div>

            <div className="max-w-sm">
              <CatalogueCard study={productExample} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
