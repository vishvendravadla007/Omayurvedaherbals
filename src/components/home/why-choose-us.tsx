import { Factory, FileText, Leaf, MessageCircle } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";

const reasons = [
  {
    icon: Leaf,
    title: "A considered range",
    copy: "Eleven products across capsules, granules, oils, roll-ons, syrups, powders and a herbal tea.",
  },
  {
    icon: FileText,
    title: "Pack information, shown",
    copy: "Net quantity, MRP, ingredient panels and suggested use are transcribed from the printed label.",
  },
  {
    icon: Factory,
    title: "A licensed manufacturer",
    copy: "Manufactured by Ayur Gen Herbals, Kukatpally, Hyderabad, under Mfg. Lic. T-1962/AYUR.",
  },
  {
    icon: MessageCircle,
    title: "A direct conversation",
    copy: "Enquire about any product on WhatsApp before you decide. There is no account or checkout on this site.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-y border-line/60 bg-sage-light/55">
      <div className="container py-20 lg:py-24">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Why enquire with us
            </p>
            <h2 className="mt-4 font-display text-[2.15rem] font-medium leading-[1.12] tracking-[-0.02em] text-forest-deep sm:text-[2.6rem]">
              Clear information, before you choose
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              This website is built around the pack, not around promises. Here
              is what you can verify before getting in touch.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={index * 0.05}>
                <div className="border-t border-forest/20 pt-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 bg-cream/70 text-forest">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-[1.3rem] font-medium leading-tight text-forest-deep">
                    {reason.title}
                  </h3>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-forest-soft">
                    {reason.copy}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-12 max-w-3xl border-t border-forest/15 pt-5 text-[11px] leading-relaxed text-forest-soft">
          Product information is provided for general reference and is not a
          substitute for advice from a qualified medical practitioner. Always
          review the physical pack before use.
        </p>
      </div>
    </section>
  );
}
