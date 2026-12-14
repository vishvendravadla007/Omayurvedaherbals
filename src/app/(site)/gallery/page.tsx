import type { Metadata } from "next";

import { BotanicalBranch, LeafGlyph } from "@/components/brand/Botanical";
import { GalleryMasonry } from "@/components/gallery/GalleryMasonry";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { catalogueContent } from "@/content/catalogue";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "The Omayurveda Herbals gallery — eleven product studies photographed in their original front-of-pack packaging.",
};

export default function GalleryPage() {
  const { studies } = catalogueContent;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-cream pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-36 -top-28 size-[38rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.2),transparent_68%)]" />
          <div className="absolute -left-24 bottom-[-10rem] h-[32rem] w-80 text-forest opacity-[0.06]">
            <BotanicalBranch className="h-full w-full" />
          </div>
          <div className="arch absolute -bottom-64 left-1/2 h-[36rem] w-[28rem] -translate-x-1/2 border border-forest/[0.07]" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
        </div>

        <div className="container-site relative">
          <div className="flex items-center gap-3 text-[0.5625rem] font-semibold uppercase tracking-[0.24em] text-forest/75">
            <span className="text-gold-dark">04</span>
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            <span>Gallery</span>
          </div>

          <h1 className="mt-8 max-w-4xl text-display-sm text-forest-deep sm:text-display-md">
            The collection,{" "}
            <span className="font-accent-italic text-gold-dark">up close.</span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink/70 sm:text-base">
            Eleven product studies, each photographed in its original
            front-of-pack packaging. No label, colour or detail has been
            recreated.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="/products" variant="forest" size="md">
              Explore the collection
            </ButtonLink>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-forest/15 bg-white px-4 py-2.5 text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-forest/75">
              <span className="lime-signal size-1 rounded-full" />
              11 studies · supplied photography
            </span>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="gallery-heading"
        className="bg-cream-deep py-section"
      >
        <div className="container-site">
          <div className="grid gap-8 border-b border-forest/10 pb-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
            <Reveal>
              <SectionLabel index="01">The photographic archive</SectionLabel>
              <h2
                id="gallery-heading"
                className="mt-6 max-w-[16ch] text-display-xs text-forest-deep sm:text-display-sm"
              >
                Eleven studies,{" "}
                <span className="font-accent-italic text-gold-dark">
                  as supplied.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="lg:pb-2">
              <p className="max-w-md text-[0.9375rem] leading-[1.9] text-ink/70">
                A quiet archive of the range — bottles, tubs and cartons across
                five formats. Select any study to see its record and pricing.
              </p>
              <p className="mt-4 flex items-center gap-2 text-[0.625rem] uppercase tracking-[0.18em] text-forest-deep/85">
                <LeafGlyph className="size-3.5 text-gold-dark" />
                Photographed in the original packaging
              </p>
            </Reveal>
          </div>

          <div className="mt-10 sm:mt-12">
            <GalleryMasonry studies={studies} />
          </div>

          <div className="mt-12 flex flex-col gap-5 border-t border-forest/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <ButtonLink href="/products" variant="forest" size="md">
              Explore the full collection
            </ButtonLink>
            <p className="max-w-sm text-[0.6875rem] leading-relaxed text-ink/70">
              Prices are shown as supplied. Full ingredient, direction and
              pack-size information is being finalised — contact the team for
              current label details.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
