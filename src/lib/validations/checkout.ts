import { z } from "zod";

import { MAX_CART_QUANTITY } from "@/lib/checkout";
import {
  customerAddressSchema,
  customerEmailSchema,
  indianPhoneSchema,
} from "@/lib/validations/customer";

export const checkoutItemSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, "Choose a product.")
    .max(120, "Product reference is too long.")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid product reference."),
  quantity: z
    .number({ message: "Quantity must be a number." })
    .int("Quantity must be a whole number.")
    .min(1, "Quantity must be at least 1.")
    .max(MAX_CART_QUANTITY, `Quantity cannot exceed ${MAX_CART_QUANTITY}.`),
});

export const checkoutSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer.")
    .refine(
      (value) => /[A-Za-z]/.test(value),
      "Please enter a valid full name.",
    ),
  email: customerEmailSchema,
  phone: indianPhoneSchema,
  address: customerAddressSchema,
  items: z
    .array(checkoutItemSchema)
    .min(1, "Your cart is empty.")
    .max(50, "Too many different items in one order."),
  // Honeypot field: real customers never see or fill this.
  company: z.string().max(0, "Invalid request.").optional().default(""),
});

export type CheckoutInput = z.input<typeof checkoutSchema>;
export type CheckoutValues = z.output<typeof checkoutSchema>;
