"use client";

import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/Button";
import { MAX_CART_QUANTITY } from "@/lib/checkout";

import { useCart } from "./CartProvider";

function clampQuantity(quantity: number): number {
  return Math.min(MAX_CART_QUANTITY, Math.max(1, Math.trunc(quantity)));
}

export function ProductAddToCart({
  slug,
  name,
}: {
  slug: string;
  name: string;
}) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const router = useRouter();

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
      <div className="inline-flex h-11 items-center justify-between rounded-md border border-forest/20 bg-white sm:w-36">
        <button
          type="button"
          aria-label={`Decrease quantity of ${name}`}
          onClick={() => setQuantity((current) => clampQuantity(current - 1))}
          disabled={quantity <= 1}
          className="inline-flex h-full w-11 items-center justify-center rounded-l-md text-forest transition-colors hover:bg-cream-deep disabled:opacity-40"
        >
          <Minus className="size-4" aria-hidden="true" />
        </button>
        <span
          aria-live="polite"
          aria-label={`Quantity: ${quantity}`}
          className="min-w-8 text-center text-sm font-semibold tabular-nums text-forest-deep"
        >
          {quantity}
        </span>
        <button
          type="button"
          aria-label={`Increase quantity of ${name}`}
          onClick={() => setQuantity((current) => clampQuantity(current + 1))}
          disabled={quantity >= MAX_CART_QUANTITY}
          className="inline-flex h-full w-11 items-center justify-center rounded-r-md text-forest transition-colors hover:bg-cream-deep disabled:opacity-40"
        >
          <Plus className="size-4" aria-hidden="true" />
        </button>
      </div>

      <Button
        type="button"
        variant="forest"
        size="lg"
        className="flex-1"
        icon={<ShoppingBag aria-hidden="true" />}
        onClick={() => {
          addItem(slug, quantity);
          toast.success(
            quantity === 1
              ? `${name} added to cart`
              : `${name} × ${quantity} added to cart`,
            {
              action: {
                label: "View cart",
                onClick: () => router.push("/cart"),
              },
            },
          );
        }}
      >
        Add to Cart
      </Button>
    </div>
  );
}
