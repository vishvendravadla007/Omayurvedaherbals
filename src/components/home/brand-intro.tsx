import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { fullAddress } from "@/config/site";

const facts = [
  { label: "Based in", value: "Kanteshwar, Nizamabad, Telangana" },
  { label: "Manufactured by", value: "Ayur Gen Herbals, Kukatpally, Hyderabad" },
  { label: "Manufacturing licence", value: "T-1962/AYUR" },
  { label: "Range", value: "11 products · 7 formats · 4 collections" },
];

export function BrandIntro() {
  return (
    <section className="border-y border-line/60 bg-ivory">
      <div className="container grid gap-10 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-28">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            Our story
          </p>
          <h2 className="mt-5 max-w-md font-display text-[2.15rem] font-medium leading-[1.1] tracking-[-0.025em] text-forest-deep sm:text-[2.7rem] lg:text-[3rem]">
            Rooted in Nizamabad. Guided by Ayurveda.
          </h2>
          <p className="mt-6 max-w-sm text-[13px] leading-relaxed text-muted">
            A family of everyday formats, presented with the information printed
            on every pack.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="text-[17px] leading-[1.75] text-forest-soft sm:text-[18px]">
            OM AYURVEDA HERBALS is an Ayurvedic range based in Kanteshwar,
            Nizamabad. It brings together capsules, granules, oils, roll-ons,
            syrups, powders and a herbal tea in a single, considered collection.
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">
            The packs are manufactured by Ayur Gen Herbals in Kukatpally,
            Hyderabad, under Mfg. Lic. T-1962/AYUR. Rather than making claims,
            we show the pack: net quantity, MRP, ingredient panel and
            manufacturer details, transcribed from the label so you can review
            it before you enquire.
          </p>

          <dl className="mt-8 divide-y divide-line/70 border-y border-line/70">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="grid gap-1 py-3.5 sm:grid-cols-[190px_1fr] sm:gap-6"
              >
                <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-ink">
                  {fact.label}
                </dt>
                <dd className="text-[13px] leading-relaxed text-forest-soft">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-2 text-[13px] font-bold text-forest transition-colors hover:text-gold-ink"
          >
            Read about the brand
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <p className="mt-4 text-[11px] text-muted">{fullAddress}</p>
        </Reveal>
      </div>
    </section>
  );
}
