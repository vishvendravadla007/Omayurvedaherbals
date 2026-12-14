"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import {
  catalogueContent,
  formatPrice,
  getCategoryName,
  type CatalogueStudy,
} from "@/content/catalogue";
import { cn } from "@/lib/utils";

import { StudyArtwork } from "./StudyArtwork";

const { browser } = catalogueContent;

type CatalogueCardProps = {
  study: CatalogueStudy;
  tone?: "light" | "dark";
  priority?: boolean;
};

/**
 * Shared catalogue card. The pack photograph and title open the product page;
 * the WhatsApp action remains a separate, clearly labelled control. A gentle
 * pointer tilt and travelling light sheen give the 2.5D packshot depth without
 * changing the supplied photography.
 */
export function CatalogueCard({
  study,
  tone = "light",
  priority = false,
}: CatalogueCardProps) {
  const href = `/products/${study.slug}`;
  const dark = tone === "dark";
  const reduceMotion = useReducedMotion();

  const rotateX = useSpring(0, { stiffness: 150, damping: 20, mass: 0.35 });
  const rotateY = useSpring(0, { stiffness: 150, damping: 20, mass: 0.35 });
  const glareX = useMotionValue(52);
  const glareY = useMotionValue(34);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.34), rgba(255,255,255,0.08) 34%, transparent 64%)`;

  const handlePointerMove = (
    event: React.PointerEvent<HTMLElement>,
  ) => {
    if (reduceMotion || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateY.set((px - 0.5) * 5);
    rotateX.set(-(py - 0.5) * 4.5);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(52);
    glareY.set(34);
  };

  return (
    <motion.article
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ type: "spring", stiffness: 160, damping: 20 }}
      className="group flex h-full flex-col [transform-style:preserve-3d]"
    >
      <div
        className={cn(
          "arch relative aspect-[4/5.05] overflow-hidden border shadow-[0_26px_64px_-46px_rgba(4,31,25,0.6)] transition-shadow duration-500 group-hover:shadow-[0_38px_90px_-44px_rgba(4,31,25,0.68)]",
          dark ? "border-gold/20" : "border-forest/10",
        )}
      >
        <Link
          href={href}
          aria-label={`${browser.cardViewLabel}: ${study.name}`}
          className="absolute inset-0 z-[5]"
        >
          <span className="sr-only">{browser.cardViewLabel}</span>
        </Link>

        <StudyArtwork
          study={study}
          priority={priority}
          className="transition-transform duration-1000 ease-silk group-hover:scale-[1.035]"
        />

        <motion.div
          aria-hidden="true"
          style={{ backgroundImage: glare }}
          className="pointer-events-none absolute inset-0 z-[6] opacity-0 mix-blend-soft-light transition-opacity duration-700 group-hover:opacity-100"
        />

        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex items-center justify-between gap-2">
          <span className="rounded-full border border-forest/10 bg-cream/90 px-3 py-1.5 text-[0.4375rem] font-semibold uppercase tracking-[0.16em] text-forest shadow-sm backdrop-blur">
            {browser.cardBadge}
          </span>
          <span className="rounded-full border border-forest/10 bg-cream/90 px-2.5 py-1.5 font-mono text-[0.5rem] tracking-[0.08em] text-forest-deep/80 shadow-sm backdrop-blur">
            Ref. {study.reference}
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <p
          className={cn(
            "flex items-center gap-2 text-[0.5rem] font-semibold uppercase tracking-[0.2em]",
            dark ? "text-gold-light/85" : "text-gold-dark",
          )}
        >
          <span
            aria-hidden="true"
            className="lime-signal size-1 shrink-0 rounded-full"
          />
          {getCategoryName(study.categoryId)} · {study.format}
        </p>
        <h3
          className={cn(
            "mt-2 font-display text-[1.65rem] leading-tight",
            dark ? "text-cream" : "text-forest-deep",
          )}
        >
          <Link
            href={href}
            className={cn(
              "transition-colors duration-300",
              dark ? "group-hover:text-gold-light" : "group-hover:text-gold-dark",
            )}
          >
            {study.name}
          </Link>
        </h3>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
          <p
            className={cn(
              "inline-flex items-baseline gap-1.5 rounded-full border px-3.5 py-1.5",
              dark
                ? "border-gold/30 bg-gold/[0.07]"
                : "border-gold/50 bg-gold/[0.09]",
            )}
          >
            <span
              className={cn(
                "font-display text-[1.3rem] leading-none tracking-[-0.01em]",
                dark ? "text-gold-light" : "text-gold-dark",
              )}
            >
              <span className="sr-only">Price: </span>
              {formatPrice(study.price)}
            </span>
            <span
              className={cn(
                "text-[0.4375rem] font-semibold uppercase tracking-[0.16em]",
                dark ? "text-cream/85" : "text-ink/70",
              )}
            >
              INR
            </span>
          </p>
        </div>

        <p
          className={cn(
            "mt-3 flex-1 text-[0.8125rem] leading-[1.75]",
            dark ? "text-cream/65" : "text-ink/65",
          )}
        >
          {study.summary}
        </p>

        <div
          className={cn(
            "mt-4 flex items-center justify-between gap-3 border-t pt-3",
            dark ? "border-cream/10" : "border-forest/10",
          )}
        >
          <Link
            href={href}
            className={cn(
              "inline-flex min-h-10 items-center gap-2 text-[0.5625rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
              dark
                ? "text-cream/85 hover:text-gold-light"
                : "text-forest hover:text-gold-dark",
            )}
          >
            {browser.cardViewLabel}
            <ArrowUpRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-500 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </Link>

          <WhatsAppButton
            productName={study.name}
            label={browser.cardAction}
            ariaLabel={`${browser.cardAction} about ${study.name}`}
            variant="ghost"
            size="sm"
            className={cn(
              "min-h-10",
              dark
                ? "text-cream/85 hover:text-gold-light"
                : "text-forest hover:text-gold-dark",
            )}
          />
        </div>
      </div>
    </motion.article>
  );
}
