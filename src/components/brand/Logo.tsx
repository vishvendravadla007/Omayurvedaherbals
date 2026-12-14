import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  tone?: "light" | "dark";
  className?: string;
  size?: "sm" | "md" | "lg";
  linked?: boolean;
  priority?: boolean;
};

const wordmarkSizes = {
  sm: {
    title: "text-[1.15rem] tracking-[0.2em]",
    subtitle: "text-[0.4375rem] tracking-[0.4em]",
    rule: "w-3",
  },
  md: {
    title: "text-[1.4rem] sm:text-[1.55rem] tracking-[0.2em]",
    subtitle: "text-[0.5rem] tracking-[0.44em]",
    rule: "w-4",
  },
  lg: {
    title: "text-[1.9rem] sm:text-[2.2rem] tracking-[0.18em]",
    subtitle: "text-[0.5625rem] tracking-[0.48em]",
    rule: "w-6",
  },
};

const imageHeights = {
  sm: "h-8",
  md: "h-11 sm:h-12",
  lg: "h-14 sm:h-16",
};

const plateSizes = {
  sm: "rounded-lg p-1.5",
  md: "rounded-xl p-2",
  lg: "rounded-2xl p-2.5 sm:p-3",
};

/**
 * Renders the supplied original logo. A light-on-dark file is used directly
 * when configured; otherwise the full-colour artwork sits on a cream brand
 * plaque so its red and green stay legible over dark photography.
 */
export function Logo({
  tone = "dark",
  className,
  size = "md",
  linked = true,
  priority = false,
}: LogoProps) {
  const { logo } = siteConfig.brand;
  const sizes = wordmarkSizes[size];

  const useAlternate = tone === "light" && Boolean(logo.srcOnDark);
  const image = (
    <Image
      src={useAlternate ? logo.srcOnDark : logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      priority={priority}
      className={cn("w-auto object-contain", imageHeights[size])}
    />
  );

  const content = logo.supplied ? (
    useAlternate ? (
      image
    ) : tone === "light" ? (
      <span
        className={cn(
          "inline-flex items-center justify-center border border-gold/35 bg-cream-light shadow-[0_16px_40px_-26px_rgba(0,0,0,0.7)]",
          plateSizes[size],
        )}
        data-logo-plate="true"
      >
        {image}
      </span>
    ) : (
      image
    )
  ) : (
    <span
      className="flex flex-col items-start leading-none"
      data-logo-placeholder="true"
    >
      <span
        className={cn(
          "font-display font-medium uppercase",
          tone === "light" ? "text-cream" : "text-forest-deep",
          sizes.title,
        )}
      >
        Omayurveda
      </span>{" "}
      <span
        className={cn(
          "mt-1 flex items-center gap-2 uppercase",
          tone === "light" ? "text-cream/85" : "text-forest-deep/85",
          sizes.subtitle,
        )}
      >
        <span
          className={cn("h-px bg-gold/80", sizes.rule)}
          aria-hidden="true"
        />
        Herbals
        <span
          className={cn("h-px bg-gold/80", sizes.rule)}
          aria-hidden="true"
        />
      </span>
    </span>
  );

  if (!linked) {
    return <span className={cn("inline-flex", className)}>{content}</span>;
  }

  return (
    <Link
      href="/"
      aria-label="Omayurveda Herbals — home"
      className={cn(
        "inline-flex transition-opacity duration-300 hover:opacity-80 focus-visible:opacity-100",
        className,
      )}
    >
      {content}
    </Link>
  );
}
