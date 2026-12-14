import { LeafGlyph } from "@/components/brand/Botanical";

const values = [
  "Rooted in Ayurveda",
  "Herbal preparations",
  "Everyday wellness",
  "Clearly presented",
];

export function ValueMarquee() {
  return (
    <section
      aria-label="Brand values"
      className="relative overflow-hidden border-y border-forest/10 bg-cream-light py-5"
    >
      <div className="marquee-mask">
        <div className="flex w-max animate-marquee items-center">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? "true" : undefined}
              className="flex shrink-0 items-center"
            >
              {values.map((value) => (
                <li
                  key={`${copy}-${value}`}
                  className="flex items-center gap-7 pr-7 text-[0.5625rem] font-semibold uppercase tracking-[0.27em] text-forest-deep/80 sm:gap-10 sm:pr-10"
                >
                  <span>{value}</span>
                  <LeafGlyph className="size-3.5 shrink-0 text-gold/90" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
