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
  showWordmark?: boolean;
};

const imageHeights = {
  sm: "h-9",
  md: "h-11 sm:h-12",
  lg: "h-14",
};

/**
 * Renders the supplied Omayurveda Herbals logo alongside an optional crisp
 * brand text lockup for clear readability on light ivory and cream surfaces.
 */
export function Logo({
  tone = "dark",
  className,
  size = "md",
  linked = true,
  priority = false,
  showWordmark = true,
}: LogoProps) {
  const { logo } = siteConfig.brand;

  const image = (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      priority={priority}
      className={cn("w-auto shrink-0 object-contain", imageHeights[size])}
    />
  );

  const content = (
    <span className="inline-flex items-center gap-3">
      {tone === "light" ? (
        <span className="inline-flex items-center justify-center rounded-xl border border-gold/30 bg-white p-1.5">
          {image}
        </span>
      ) : (
        image
      )}
      {showWordmark ? (
        <span className="flex flex-col text-left leading-tight">
          <span
            className={cn(
              "font-display text-base font-medium tracking-tight sm:text-lg",
              tone === "light" ? "text-cream" : "text-forest",
            )}
          >
            Om Ayurveda
          </span>
          <span
            className={cn(
              "text-[0.6875rem] font-semibold uppercase tracking-[0.18em]",
              tone === "light" ? "text-gold-light" : "text-gold-dark",
            )}
          >
            Herbals
          </span>
        </span>
      ) : null}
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
        "inline-flex items-center transition-opacity duration-200 hover:opacity-85",
        className,
      )}
    >
      {content}
    </Link>
  );
}
