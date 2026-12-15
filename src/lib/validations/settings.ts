import { z } from "zod";

export const socialLinkSchema = z.object({
  label: z
    .string()
    .trim()
    .min(2, "Platform label is required.")
    .max(40, "Platform label must be 40 characters or fewer."),
  href: z
    .string()
    .trim()
    .url("Enter a valid https:// social URL.")
    .refine(
      (url) => url.startsWith("https://") || url.startsWith("http://"),
      "URL must start with https:// or http://.",
    ),
});

export const businessSettingsSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(2, "Business name must be at least 2 characters.")
    .max(120, "Business name must be 120 characters or fewer."),
  logoUrl: z
    .string()
    .trim()
    .min(1, "Logo path or URL is required.")
    .max(500),
  logoPublicId: z.string().trim().max(300).nullable().optional(),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid contact phone number.")
    .max(40),
  email: z
    .string()
    .trim()
    .email("Enter a valid contact email address.")
    .max(254),
  address: z
    .string()
    .trim()
    .min(8, "Enter the complete business address.")
    .max(500),
  whatsappNumber: z
    .string()
    .trim()
    .transform((val) => val.replace(/\D/g, ""))
    .refine(
      (digits) => /^[0-9]{10,15}$/.test(digits),
      "WhatsApp number must contain 10 to 15 digits with country code (e.g. 919848878029).",
    ),
  websiteUrl: z
    .string()
    .trim()
    .url("Enter a valid website URL (e.g. https://www.omayurvedaherbals.com)."),
  socialLinks: z.array(socialLinkSchema).max(10).default([]),
});

export type BusinessSettingsValues = z.output<typeof businessSettingsSchema>;
