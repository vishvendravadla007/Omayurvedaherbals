import type { SVGProps } from "react";

import { cn } from "@/lib/utils";

/**
 * Hand-drawn botanical line art — a decorative brand motif, not a logo.
 * Deliberately airy so it can sit behind type without competing with it.
 */
export function BotanicalBranch({
  className,
  strokeWidth = 0.75,
  ...props
}: SVGProps<SVGSVGElement> & { strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 240 520"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none", className)}
      {...props}
    >
      <path d="M121 505c9-82-15-143-2-214 12-66 44-119 29-218" />
      <g>
        <path d="M122 449c-23-30-57-39-83-22 17 26 51 35 83 22Z" />
        <path d="M122 449c-25-6-48-22-57-42" />
        <path d="M120 392c29-31 68-37 94-17-20 27-58 34-94 17Z" />
        <path d="M120 392c29-7 54-22 66-41" />
        <path d="M121 334c-26-29-62-35-87-15 19 26 55 32 87 15Z" />
        <path d="M121 334c-24-6-47-20-58-38" />
        <path d="M126 274c28-27 64-29 86-7-20 24-55 27-86 7Z" />
        <path d="M126 274c26-3 49-14 62-29" />
        <path d="M136 214c-20-26-51-34-74-18 14 24 45 33 74 18Z" />
        <path d="M136 214c-20-7-39-20-48-35" />
        <path d="M145 158c23-22 53-24 72-6-16 21-46 24-72 6Z" />
        <path d="M145 158c21-2 41-11 52-23" />
        <path d="M153 108c-16-22-42-30-61-17 11 20 36 28 61 17Z" />
        <path d="M153 108c-16-6-32-17-40-29" />
        <path d="M157 72c17-16 39-17 53-3-12 15-34 17-53 3Z" />
      </g>
      <circle cx="186" cy="47" r="3.25" />
      <circle cx="97" cy="137" r="2" opacity="0.65" />
    </svg>
  );
}

/** Small leaf motif used as a typographic separator. */
export function LeafGlyph({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none", className)}
      {...props}
    >
      <path d="M20 4C11.5 4 5 8.5 5 15.5c0 2.4 1.1 4.5 1.1 4.5S9.5 9 20 4Z" />
      <path d="M6.1 20C9.8 14.2 14.2 10.2 19 6.5" />
    </svg>
  );
}
