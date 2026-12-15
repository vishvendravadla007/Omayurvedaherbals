import { z } from "zod";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const slugSchema = z
  .string()
  .trim()
  .min(2, "Slug must be at least 2 characters.")
  .max(140, "Slug must be 140 characters or fewer.")
  .regex(
    SLUG_PATTERN,
    "Use lowercase letters, numbers and single hyphens only.",
  );

export const productImageSchema = z.object({
  cloudinaryPublicId: z.string().trim().min(1, "Image public ID is required."),
  secureUrl: z.string().url("Image URL must be a valid URL."),
  altText: z
    .string()
    .trim()
    .min(4, "Describe the image for screen readers.")
    .max(160, "Alt text must be 160 characters or fewer."),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
  sortOrder: z.number().int().min(0).default(0),
  isPrimary: z.boolean().default(false),
});

export const specificationSchema = z.object({
  label: z.string().trim().min(1, "Specification label is required.").max(80),
  value: z.string().trim().min(1, "Specification value is required.").max(240),
});

export const productFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Product name must be at least 2 characters.")
      .max(120, "Product name must be 120 characters or fewer."),
    slug: slugSchema,
    categoryId: z
      .string()
      .regex(UUID_PATTERN, "Choose a category.")
      .or(z.literal("")),
    shortDescription: z
      .string()
      .trim()
      .min(10, "Short description must be at least 10 characters.")
      .max(240, "Short description must be 240 characters or fewer."),
    description: z
      .string()
      .trim()
      .min(20, "Full description must be at least 20 characters.")
      .max(10000, "Full description must be 10,000 characters or fewer."),
    price: z
      .number({ message: "Enter the product price." })
      .min(0, "Price cannot be negative.")
      .max(10000000, "Price is too large."),
    discountedPrice: z
      .number({ message: "Enter a valid discounted price." })
      .gt(0, "Discounted price must be greater than zero.")
      .max(10000000, "Discounted price is too large.")
      .nullable(),
    primaryImageUrl: z
      .string()
      .trim()
      .max(500, "Image path must be 500 characters or fewer.")
      .nullable()
      .optional(),
    images: z
      .array(productImageSchema)
      .max(8, "A product can have up to 8 images.")
      .default([]),
    ingredients: z
      .array(z.string().trim().min(1))
      .max(100, "Ingredients cannot exceed 100 entries.")
      .default([]),
    specifications: z
      .array(specificationSchema)
      .max(50, "Specifications cannot exceed 50 entries.")
      .default([]),
    usageInstructions: z
      .string()
      .trim()
      .max(5000, "Usage instructions must be 5,000 characters or fewer.")
      .default(""),
    netQuantity: z
      .string()
      .trim()
      .max(100, "Net quantity must be 100 characters or fewer.")
      .default(""),
    manufacturerInformation: z
      .string()
      .trim()
      .max(1000, "Manufacturer information must be 1,000 characters or fewer.")
      .default(""),
    availability: z
      .enum(["in_stock", "out_of_stock", "preorder"])
      .default("in_stock"),
    sortOrder: z.number().int().min(0).default(0),
    isFeatured: z.boolean().default(false),
    isPublished: z.boolean().default(false),
    seoTitle: z
      .string()
      .trim()
      .max(70, "SEO title must be 70 characters or fewer.")
      .default(""),
    seoDescription: z
      .string()
      .trim()
      .max(180, "SEO description must be 180 characters or fewer.")
      .default(""),
  })
  .superRefine((value, context) => {
    if (value.discountedPrice !== null) {
      if (value.price <= 0) {
        context.addIssue({
          code: "custom",
          path: ["discountedPrice"],
          message:
            "Enter a valid regular price greater than zero before setting a discounted price.",
        });
      } else if (value.discountedPrice >= value.price) {
        context.addIssue({
          code: "custom",
          path: ["discountedPrice"],
          message: "Discounted price must be lower than the regular price.",
        });
      }
    }

    const primaryImages = value.images.filter((image) => image.isPrimary);
    if (primaryImages.length > 1) {
      context.addIssue({
        code: "custom",
        path: ["images"],
        message: "Choose only one primary image.",
      });
    }
  });

export type ProductFormInput = z.input<typeof productFormSchema>;
export type ProductFormValues = z.output<typeof productFormSchema>;

export function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 140);
}
