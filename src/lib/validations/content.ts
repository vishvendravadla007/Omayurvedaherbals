import { z } from "zod";

export const contentKeySchema = z
  .string()
  .trim()
  .min(2, "Content key is required.")
  .max(120, "Content key must be 120 characters or fewer.")
  .regex(
    /^[a-z0-9]+(?:[._-][a-z0-9]+)*$/,
    "Use lowercase letters, numbers, dots, underscores or hyphens.",
  );

export const websiteContentSchema = z.object({
  key: contentKeySchema,
  section: z
    .string()
    .trim()
    .min(2, "Section is required.")
    .max(80, "Section must be 80 characters or fewer."),
  label: z
    .string()
    .trim()
    .max(120, "Label must be 120 characters or fewer.")
    .default(""),
  content: z.record(z.string(), z.unknown()).default({}),
  isPublished: z.boolean().default(false),
});

export const homepageContentSchema = z.object({
  eyebrow: z.string().trim().min(2).max(120),
  headline: z.string().trim().min(4, "Headline must be at least 4 characters.").max(180),
  supportingDescription: z
    .string()
    .trim()
    .min(10, "Supporting description must be at least 10 characters.")
    .max(600),
  heroImageUrl: z.string().trim().min(1, "Hero image URL or path is required.").max(500),
  heroImageAlt: z.string().trim().min(2).max(160),
  brandIntroEyebrow: z.string().trim().min(2).max(120),
  brandIntroTitle: z.string().trim().min(2).max(180),
  brandIntroBody: z.string().trim().min(10).max(2000),
  promotionalBannerEnabled: z.boolean().default(true),
  promotionalBannerText: z.string().trim().max(300).default(""),
  featuredProductIds: z.array(z.string().uuid()).max(12).default([]),
  showCategories: z.boolean().default(true),
  showFeatured: z.boolean().default(true),
  showOffers: z.boolean().default(true),
  showBrandIntro: z.boolean().default(true),
  showContact: z.boolean().default(true),
});

export type WebsiteContentInput = z.input<typeof websiteContentSchema>;
export type WebsiteContentValues = z.output<typeof websiteContentSchema>;
export type HomepageContentValues = z.output<typeof homepageContentSchema>;
