import { z } from "zod";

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
    email: z
      .string()
      .trim()
      .max(254, "Email must be 254 characters or fewer.")
      .email("Enter a valid email address.")
      .or(z.literal("")),
    phone: z
      .string()
      .trim()
      .max(30, "Phone number must be 30 characters or fewer.")
      .regex(
        /^[+\d][\d\s().-]{6,}$/,
        "Enter a valid phone number, including country or area code.",
      )
      .or(z.literal("")),
    productId: z
      .string()
      .regex(UUID_PATTERN, "Choose a valid product.")
      .or(z.literal("")),
    message: z
      .string()
      .trim()
      .min(5, "Please enter a short message (at least 5 characters).")
      .max(2000, "Message must be 2,000 characters or fewer."),
    source: z
      .enum(["contact_form", "whatsapp", "product_page"])
      .default("contact_form"),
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
