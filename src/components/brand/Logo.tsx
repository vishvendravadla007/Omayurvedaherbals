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
  src?: string;
  alt?: string;
};

const imageHeights = {
  sm: "h-9",
  md: "h-11 sm:h-12",
  lg: "h-14",
};

export function Logo({
  tone = "dark",
  className,
  size = "md",
  linked = true,
  priority = false,
  showWordmark = true,
  src,
  alt,
}: LogoProps) {
  const { logo } = siteConfig.brand;
  const resolvedSrc = src || logo.src;
  const resolvedAlt = alt || logo.alt;

  const image = (
    <Image
      src={resolvedSrc}
      alt={resolvedAlt}
      width={logo.width}
      height={logo.height}
      priority={priority}
      className={cn("w-auto shrink-0 object-contain", imageHeights[size])}
    />
  );

  const content = (
    <span className="inline-flex items-center gap-2.5">
      {tone === "light" ? (
        <span className="inline-flex items-center justify-center rounded-md border border-gold/30 bg-white p-1">
          {image}
        </span>
      ) : (
        image
      )}
      {showWordmark ? (
        <span className="flex flex-nowrap items-baseline gap-x-1.5 whitespace-nowrap text-left leading-tight">
          <span
            className={cn(
              "font-display text-sm font-semibold tracking-tight sm:text-lg",
              tone === "light" ? "text-cream" : "text-forest-deep",
            )}
          >
            OM AYURVEDA
          </span>
          <span
            className={cn(
              "font-display text-sm font-semibold tracking-tight sm:text-lg",
              tone === "light" ? "text-gold-light" : "text-gold-dark",
            )}
          >
            HERBALS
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
      aria-label="OM AYURVEDA HERBALS — Home"
      className={cn(
        "inline-flex items-center transition-opacity duration-150 hover:opacity-90",
        className,
      )}
    >
      {content}
    </Link>
  );
}
