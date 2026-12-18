"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { useCart } from "./CartProvider";

export function CartLink({
  className,
  showLabel = false,
}: {
  className?: string;
  showLabel?: boolean;
}) {
  const { count, hydrated } = useCart();
  const badge = hydrated && count > 0 ? count : null;

  return (
    <Link
      href="/cart"
      aria-label={badge ? `Shopping cart, ${badge} items` : "Shopping cart"}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 rounded-md border border-forest/20 bg-white text-forest transition-colors hover:border-forest hover:bg-cream-deep",
        showLabel ? "min-h-10 px-4 text-sm font-medium" : "size-10",
        className,
      )}
    >
      <ShoppingBag className="size-5" aria-hidden="true" strokeWidth={1.75} />
      {showLabel ? <span>Cart</span> : null}
      {badge ? (
        <span
          aria-hidden="true"
          className="absolute -right-1.5 -top-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-gold px-1.5 text-[0.6875rem] font-semibold leading-5 text-ink tabular-nums"
        >
          {badge > 99 ? "99+" : badge}
        </span>
      ) : null}
    </Link>
  );
}
