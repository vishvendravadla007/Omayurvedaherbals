import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  priority?: boolean;
}

export function Logo({ className, priority = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="OM Ayurveda Herbals — home"
      className={cn("group flex items-center gap-3", className)}
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-line/80 transition-shadow duration-200 group-hover:ring-gold/50">
        <Image
          src="/images/brand/logo-mark.png"
          alt=""
          width={96}
          height={96}
          priority={priority}
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col">
        <span className="font-display text-[1.3rem] font-semibold leading-none tracking-[-0.015em] text-forest-deep sm:text-[1.45rem]">
          Om Ayurveda
        </span>
        <span className="mt-1.5 text-[9px] font-bold uppercase leading-none tracking-[0.34em] text-gold-ink">
          Herbals
        </span>
      </span>
    </Link>
  );
}
