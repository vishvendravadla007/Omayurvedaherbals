import { z } from "zod";

const INDIAN_MOBILE_PATTERN = /^[6-9]\d{9}$/;
const REPEATED_DIGIT_PATTERN = /^(\d)\1{9}$/;
const ALLOWED_PHONE_CHARS_PATTERN = /^\+?[\d\s-]+$/;
const STRICT_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const INDIAN_PIN_PATTERN = /\b[1-9]\d{5}\b/;
const REPEATED_CHAR_PATTERN = /(.)\1{5,}/;

/**
 * Normalizes a phone input string as the user types:
 * - Allows only digits, spaces, hyphens, and an optional leading `+`
 * - Caps bare numbers at 10 digits (e.g. `9848878029` or `9123456789`)
 * - Caps numbers with a leading `+` (e.g. `+91 98488 78029`) at 12 digits
 * - Preserves a pasted 12-digit `91XXXXXXXXXX` Indian number as `+91...`
 */
export function sanitizePhoneInput(raw: string): string {
  let cleaned = "";
  for (let i = 0; i < raw.length; i += 1) {
    const ch = raw[i];
    if (ch === "+" && cleaned.length === 0) {
      cleaned += ch;
    } else if (/[\d\s-]/.test(ch)) {
      cleaned += ch;
    }
  }

  const allDigits = cleaned.replace(/\D/g, "");
  if (
    !cleaned.startsWith("+") &&
    allDigits.length === 12 &&
    allDigits.startsWith("91") &&
    INDIAN_MOBILE_PATTERN.test(allDigits.slice(2))
  ) {
    cleaned = `+${cleaned}`;
  }

  const maxDigits = cleaned.startsWith("+") ? 12 : 10;
  let result = "";
  let digitCount = 0;
  for (const ch of cleaned) {
    if (/\d/.test(ch)) {
      if (digitCount >= maxDigits) break;
      digitCount += 1;
    }
    result += ch;
  }

  return result;
}

export const indianPhoneSchema = z
  .string()
  .trim()
  .superRefine((value, ctx) => {
    if (!value) {
      ctx.addIssue({
        code: "custom",
        message: "Enter your 10-digit mobile number.",
      });
      return;
    }

    if (!ALLOWED_PHONE_CHARS_PATTERN.test(value)) {
      ctx.addIssue({
        code: "custom",
        message:
          "Phone number can only contain digits, spaces, hyphens, and an optional leading +91.",
      });
      return;
    }

    const digits = value.replace(/\D/g, "");
    let localDigits = digits;

    if (value.startsWith("+")) {
      if (!digits.startsWith("91")) {
        ctx.addIssue({
          code: "custom",
          message:
            "Enter a valid 10-digit Indian mobile number (with optional +91).",
        });
        return;
      }
      localDigits = digits.slice(2);
    } else if (digits.length === 12 && digits.startsWith("91")) {
      localDigits = digits.slice(2);
    }

    if (localDigits.length < 10) {
      ctx.addIssue({
        code: "custom",
        message: "Enter a complete 10-digit mobile number.",
      });
      return;
    }

    if (localDigits.length > 10) {
      ctx.addIssue({
        code: "custom",
        message: "Phone number cannot be more than 10 digits (excluding +91).",
      });
      return;
    }

    if (!INDIAN_MOBILE_PATTERN.test(localDigits)) {
      ctx.addIssue({
        code: "custom",
        message:
          "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.",
      });
      return;
    }

    if (REPEATED_DIGIT_PATTERN.test(localDigits)) {
      ctx.addIssue({
        code: "custom",
        message: "Enter a valid mobile number.",
      });
    }
  });

export const customerEmailSchema = z
  .string()
  .trim()
  .min(1, "Enter your email address.")
  .max(254, "Email must be 254 characters or fewer.")
  .email("Enter a valid email address.")
  .refine(
    (value) => !value.includes("..") && STRICT_EMAIL_PATTERN.test(value),
    "Enter a valid email address (for example, you@example.com).",
  );

export const customerAddressSchema = z
  .string()
  .trim()
  .min(15, "Enter your full delivery address (at least 15 characters).")
  .max(500, "Address must be 500 characters or fewer.")
  .refine(
    (value) => /[A-Za-z]/.test(value),
    "Enter a valid delivery address including street, area, and city.",
  )
  .refine(
    (value) => value.split(/\s+/).filter(Boolean).length >= 3,
    "Include house/street, area, city, state, and PIN code.",
  )
  .refine(
    (value) => INDIAN_PIN_PATTERN.test(value),
    "Include a valid 6-digit Indian PIN code (for example, 503002).",
  )
  .refine(
    (value) => !REPEATED_CHAR_PATTERN.test(value),
    "Enter a valid delivery address without repeated characters.",
  );

export const safeHttpUrlSchema = z
  .string()
  .trim()
  .url("Enter a valid https:// URL.")
  .refine((value) => {
    try {
      const protocol = new URL(value).protocol;
      return protocol === "https:" || protocol === "http:";
    } catch {
      return false;
    }
  }, "URL must start with https:// or http://.");

export const safeHttpsUrlSchema = z
  .string()
  .trim()
  .url("Enter a valid https:// URL.")
  .refine((value) => {
    try {
      return new URL(value).protocol === "https:";
    } catch {
      return false;
    }
  }, "URL must start with https://.");

export function isSafeAssetUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/")) {
    return (
      !trimmed.startsWith("//") &&
      !trimmed.includes("\\") &&
      !/[\u0000-\u001f\u007f]/.test(trimmed)
    );
  }
  try {
    return new URL(trimmed).protocol === "https:";
  } catch {
    return false;
  }
}

export const safeAssetUrlSchema = z
  .string()
  .trim()
  .max(500, "URL must be 500 characters or fewer.")
  .refine(
    isSafeAssetUrl,
    "Enter a valid https:// URL or a relative path starting with /.",
  );
