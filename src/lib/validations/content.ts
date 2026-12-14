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

export type WebsiteContentInput = z.input<typeof websiteContentSchema>;
export type WebsiteContentValues = z.output<typeof websiteContentSchema>;
