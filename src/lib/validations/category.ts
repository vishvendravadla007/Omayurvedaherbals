import { z } from "zod";

import { safeAssetUrlSchema } from "@/lib/validations/customer";
import { slugSchema } from "@/lib/validations/product";

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Category name must be at least 2 characters.")
    .max(80, "Category name must be 80 characters or fewer."),
  slug: slugSchema,
  description: z
    .string()
    .trim()
    .max(500, "Description must be 500 characters or fewer.")
    .default(""),
  imageUrl: safeAssetUrlSchema.or(z.literal("")).nullable().optional(),
  sortOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().default(true),
});

export type CategoryInput = z.input<typeof categorySchema>;
export type CategoryValues = z.output<typeof categorySchema>;
