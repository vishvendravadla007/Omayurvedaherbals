import { z } from "zod";

import {
  customerEmailSchema,
  indianPhoneSchema,
} from "@/lib/validations/customer";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const ENQUIRY_STATUS_OPTIONS = [
  "new",
  "contacted",
  "order_confirmed",
  "completed",
  "cancelled",
] as const;

export const enquirySchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Please enter your name (at least 2 characters).")
      .max(100, "Name must be 100 characters or fewer."),
    email: customerEmailSchema.or(z.literal("")),
    phone: indianPhoneSchema.or(z.literal("")),
    productId: z
      .string()
      .regex(UUID_PATTERN, "Choose a valid product.")
      .or(z.literal("")),
    message: z
      .string()
      .trim()
      .max(2000, "Message must be 2,000 characters or fewer.")
      .refine((value) => {
        const stripped = value.replace(/^\[[^\]]{1,160}\]\s*/, "").trim();
        return stripped.length >= 5;
      }, "Please enter a short message (at least 5 characters)."),
    source: z
      .enum(["contact_form", "whatsapp", "product_page"])
      .default("contact_form"),
    // Honeypot field: real customers never see or fill this.
    company: z.string().max(0, "Invalid request.").optional().default(""),
  })
  .superRefine((value, context) => {
    if (!value.email && !value.phone) {
      context.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Provide a phone number or an email address so we can reply.",
      });
    }
  });

export const enquiryUpdateSchema = z.object({
  status: z.enum([
    "new",
    "contacted",
    "order_confirmed",
    "completed",
    "cancelled",
    "in_progress",
    "resolved",
    "archived",
  ]),
  adminNotes: z
    .string()
    .trim()
    .max(2000, "Internal notes must be 2,000 characters or fewer.")
    .default(""),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryValues = z.output<typeof enquirySchema>;
export type EnquiryUpdateValues = z.output<typeof enquiryUpdateSchema>;
