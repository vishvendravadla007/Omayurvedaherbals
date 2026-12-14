"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { LeafGlyph } from "@/components/brand/Botanical";
import { HeroPortal } from "@/components/home/HeroPortal";
import { ButtonLink } from "@/components/ui/Button";
import { formatPrice, getStudyBySlug } from "@/content/catalogue";
import { siteConfig } from "@/config/site";
import { homeContent } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;

const floatingLeaves = [
  {
    className: "left-[3%] top-[12%] size-6 rotate-[-18deg] text-forest/35",
    delay: 0,
  },
  {
    className:
      "right-[1%] top-[42%] size-5 rotate-[24deg] text-gold-dark/45",
    delay: 1.2,
  },
  {
    className:
      "bottom-[16%] right-[10%] size-7 rotate-[52deg] text-forest/25",
    delay: 2.1,
  },
] as const;

export function HomeHero() {
  const { hero } = homeContent;
  const sectionRef = useRef<HTMLElement>(null);
  const featured = getStudyBySlug("ashwagandha-capsules");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const item = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.95,
      delay,
      ease: EASE,
    },
  });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-cream pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-40 top-24 size-[34rem] rounded-full bg-sage-light/70 blur-3xl" />
        <div className="absolute -right-32 top-10 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.16),transparent_68%)]" />
        <div className="absolute -bottom-24 left-[38%] size-[26rem] rounded-full bg-peach/60 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-forest/10 to-transparent" />
      </div>

      <div className="container-site relative grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
        <motion.div style={{ y: contentY }} className="relative max-w-2xl">
          <motion.div {...item(0.04)} className="flex flex-wrap items-center gap-4">
            <span className="relative inline-flex rounded-2xl border border-forest/10 bg-white p-1.5 shadow-[0_18px_44px_-30px_rgba(36,92,56,0.45)]">
              <Image
                src={siteConfig.brand.logo.src}
                alt={siteConfig.brand.logo.alt}
                width={siteConfig.brand.logo.width}
                height={siteConfig.brand.logo.height}
                priority
                className="h-10 w-auto object-contain sm:h-11"
              />
            </span>

            <span className="flex flex-col gap-2">
              <span className="text-[0.5625rem] font-semibold uppercase tracking-[0.26em] text-forest-deep">
                {hero.eyebrow}
              </span>
              <span className="flex items-center gap-2.5 text-[0.5rem] font-semibold uppercase tracking-[0.24em] text-ink/60">
                <span className="lime-signal size-1 rounded-full" aria-hidden="true" />
                {hero.eyebrowDetail}
              </span>
            </span>
          </motion.div>

          <h1
            id="hero-heading"
            className="mt-8 font-display text-[clamp(3.1rem,6.1vw,6.1rem)] font-normal leading-[0.94] tracking-[-0.04em] text-forest-deep sm:mt-9"
          >
            <motion.span className="block" {...item(0.12)}>
              {hero.headline.lead}
            </motion.span>
            <motion.span className="block" {...item(0.2)}>
              <span className="font-accent-italic text-forest">
                {hero.headline.accent}
              </span>{" "}
              {hero.headline.close}
            </motion.span>
          </h1>

          <motion.p
            {...item(0.32)}
            className="mt-7 max-w-[32rem] text-[0.9375rem] leading-[1.9] text-ink/70 sm:text-base"
          >
            {hero.subheading}
          </motion.p>

          <motion.div
            {...item(0.42)}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <ButtonLink href={hero.primaryCta.href} variant="forest" size="lg">
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="outline" size="lg">
              {hero.secondaryCta.label}
            </ButtonLink>
          </motion.div>

          <motion.ul
            {...item(0.52)}
            className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-ink/65 sm:mt-10"
          >
            {hero.values.map((value, index) => (
              <li key={value} className="flex items-center gap-2.5 whitespace-nowrap">
                <span
                  aria-hidden="true"
                  className={
                    index === 0
                      ? "lime-signal size-1 rounded-full"
                      : "size-[3px] rounded-full bg-gold-dark/45"
                  }
                />
                {value}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          style={{ y: sceneY }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.18, ease: EASE }}
          className="relative mx-auto w-full max-w-[30rem] lg:max-w-[34rem] xl:max-w-[36rem]"
        >
          {floatingLeaves.map((leaf, index) => (
            <span
              key={index}
              aria-hidden="true"
              className={`pointer-events-none absolute z-20 animate-breathe ${leaf.className}`}
              style={{ animationDelay: `${leaf.delay}s` }}
            >
              <LeafGlyph className="size-full" />
            </span>
          ))}

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -left-5 -top-5 hidden h-24 w-24 rounded-tl-[2rem] border-l border-t border-gold/30 sm:block"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 hidden h-28 w-28 rounded-br-[2rem] border-b border-r border-forest/15 sm:block"
            />

            <div className="arch relative aspect-[4/4.35] w-full overflow-hidden border border-forest/10 bg-[linear-gradient(160deg,#f6f9f1_0%,#e7f0df_48%,#d8e7cd_100%)] shadow-[0_44px_100px_-52px_rgba(36,92,56,0.5)] sm:aspect-[4/4.2]">
              <HeroPortal />
            </div>

            {featured ? (
              <Link
                href={`/products/${featured.slug}`}
                className="group absolute -bottom-6 left-0 z-30 flex w-[13.5rem] items-end gap-3 rounded-[1.4rem] border border-forest/10 bg-white/95 p-3.5 shadow-[0_26px_60px_-34px_rgba(36,92,56,0.55)] backdrop-blur-md transition-all duration-500 ease-silk hover:-translate-y-1 sm:-left-6 sm:w-[15.5rem]"
              >
                <span className="relative block h-24 w-14 shrink-0 sm:h-28 sm:w-16">
                  <Image
                    src={featured.image.src}
                    alt={featured.image.alt}
                    fill
                    sizes="80px"
                    className="object-contain drop-shadow-[0_16px_16px_rgba(36,92,56,0.22)] transition-transform duration-500 ease-silk group-hover:scale-[1.04]"
                  />
                </span>
                <span className="min-w-0 pb-1">
                  <span className="block text-[0.4375rem] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    Featured · {featured.reference}
                  </span>
                  <span className="mt-1 block font-display text-[1.05rem] leading-[1.1] text-forest-deep">
                    {featured.name}
                  </span>
                  <span className="mt-2 inline-flex items-baseline gap-1 rounded-full bg-gold px-3 py-1 text-forest-deep">
                    <span className="text-[0.8125rem] font-semibold leading-none">
                      <span className="sr-only">Price: </span>
                      {formatPrice(featured.price)}
                    </span>
                    <span className="text-[0.375rem] font-semibold uppercase tracking-[0.12em]">
                      INR
                    </span>
                  </span>
                </span>
              </Link>
            ) : null}

            <div className="absolute -right-2 top-6 z-30 hidden items-center gap-2 rounded-full border border-forest/10 bg-white/90 px-3.5 py-2 shadow-[0_14px_34px_-26px_rgba(36,92,56,0.5)] backdrop-blur-md sm:flex">
              <span className="size-1.5 rounded-full bg-forest" aria-hidden="true" />
              <span className="text-[0.5rem] font-semibold uppercase tracking-[0.2em] text-forest-deep">
                Botanical study
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="container-site relative z-10 mt-14 lg:mt-16"
      >
        <div className="flex items-center justify-between gap-4 border-t border-forest/10 py-5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="relative block h-7 w-px overflow-hidden bg-forest/15"
            >
              <motion.span
                className="absolute inset-x-0 top-0 h-3 bg-forest"
                animate={{ y: [-12, 28] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </span>
            <span className="text-[0.5rem] font-semibold uppercase tracking-[0.24em] text-ink/65">
              Scroll to discover
            </span>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <LeafGlyph className="size-3 text-gold-dark" />
            <span className="text-[0.5rem] font-semibold uppercase tracking-[0.24em] text-forest-deep/85">
              {hero.tagline}
            </span>
          </div>

          <span className="font-accent-italic text-sm text-forest">
            Omayurveda
          </span>
        </div>
      </motion.div>
    </section>
  );
}
