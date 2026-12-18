import { z } from "zod";

import { MAX_CART_QUANTITY } from "@/lib/checkout";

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
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .max(254, "Email must be 254 characters or fewer.")
    .email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number must be 30 characters or fewer.")
    .regex(
      /^[+\d][\d\s().-]{6,}$/,
      "Enter a valid phone number, including country code.",
    ),
  address: z
    .string()
    .trim()
    .min(10, "Enter your full delivery address.")
    .max(600, "Address must be 600 characters or fewer."),
  items: z
    .array(checkoutItemSchema)
    .min(1, "Your cart is empty.")
    .max(50, "Too many different items in one order."),
  // Honeypot field: real customers never see or fill this.
  company: z.string().max(0, "Invalid request.").optional().default(""),
});

export type CheckoutInput = z.input<typeof checkoutSchema>;
export type CheckoutValues = z.output<typeof checkoutSchema>;
