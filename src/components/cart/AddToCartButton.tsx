"use client";

import { ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import {
  Button,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/Button";

import { useCart } from "./CartProvider";

export function AddToCartButton({
  slug,
  name,
  quantity = 1,
  label = "Add to Cart",
  variant = "forest",
  size = "sm",
  className,
}: {
  slug: string;
  name: string;
  quantity?: number;
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  const { addItem } = useCart();
  const router = useRouter();

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      icon={<ShoppingBag aria-hidden="true" />}
      aria-label={`${label}: ${name}`}
      onClick={() => {
        addItem(slug, quantity);
        toast.success(`${name} added to cart`, {
          action: {
            label: "View cart",
            onClick: () => router.push("/cart"),
          },
        });
      }}
    >
      {label}
    </Button>
  );
}
