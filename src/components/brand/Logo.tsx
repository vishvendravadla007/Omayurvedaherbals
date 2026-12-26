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
  sm: "h-7 min-[400px]:h-8 sm:h-9",
  md: "h-11 sm:h-12",
  lg: "h-14",
};

const wordmarkSizes = {
  sm: "text-[0.6875rem] tracking-[0.005em] min-[400px]:text-[0.8125rem] sm:tracking-[0.02em] md:text-[0.8125rem] lg:text-[1.0625rem] xl:text-[1.25rem]",
  md: "text-base sm:text-lg",
  lg: "text-lg sm:text-2xl",
};

const barHeights = {
  sm: "h-[2.5px] lg:h-[3px]",
  md: "h-[3px]",
  lg: "h-[3.5px]",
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
      quality={95}
      sizes="112px"
      priority={priority}
      className={cn("w-auto shrink-0 object-contain", imageHeights[size])}
    />
  );

  const content = (
    <span className="inline-flex items-center gap-1.5 sm:gap-2.5">
      {tone === "light" ? (
        <span className="inline-flex items-center justify-center rounded-md border border-gold/30 bg-white p-1">
          {image}
        </span>
      ) : (
        image
      )}
      {showWordmark ? (
        <span className="inline-flex flex-col items-stretch whitespace-nowrap text-left">
          <span
            className={cn(
              "font-bold uppercase leading-[1.1] tracking-[0.02em]",
              wordmarkSizes[size],
              tone === "light" ? "text-cream" : "text-[#0B6B35]",
            )}
            style={{
              fontFamily:
                'Georgia, "Liberation Serif", "Times New Roman", var(--font-display), serif',
            }}
          >
            OM AYURVEDA HERBALS
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "mt-[3px] block w-full rounded-full bg-[#FFB800]",
              barHeights[size],
            )}
          />
        </span>
      ) : null}
    </span>
  );

  if (!linked) {
    return <span className={cn("inline-flex shrink-0", className)}>{content}</span>;
  }

  return (
    <Link
      href="/"
      aria-label="OM AYURVEDA HERBALS — Home"
      className={cn(
        "inline-flex shrink-0 items-center transition-opacity duration-150 hover:opacity-90",
        className,
      )}
    >
      {content}
    </Link>
  );
}
