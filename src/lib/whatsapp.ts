import { siteConfig } from "@/config/site";

const DEFAULT_MESSAGE =
  "Hello Omayurveda Herbals, I would like to know more about your Ayurvedic and herbal products.";

export function getWhatsAppNumber(): string {
  return siteConfig.contact.whatsapp.value.replace(/\D/g, "");
}

export function isWhatsAppConfigured(): boolean {
  return getWhatsAppNumber().length >= 8;
}

export function buildWhatsAppMessage(
  options: { productName?: string; context?: string } = {},
): string {
  if (options.productName) {
    return `Hello Omayurveda Herbals, I would like to enquire about "${options.productName}". Could you please share more details?`;
  }

  if (options.context) {
    return `Hello Omayurveda Herbals, I would like to know more about ${options.context}.`;
  }

  return DEFAULT_MESSAGE;
}

export type EnquiryLink = {
  href: string;
  external: boolean;
};

/**
 * Returns a real wa.me link when the number is configured. Until the business
 * number is supplied, the CTA falls back to the contact page instead of a
 * broken WhatsApp link.
 */
export function getWhatsAppEnquiryLink(
  options: { productName?: string; context?: string } = {},
): EnquiryLink {
  const number = getWhatsAppNumber();
  const message = buildWhatsAppMessage(options);

  if (!isWhatsAppConfigured()) {
    return {
      href: `/contact?enquiry=${options.productName ? "product" : "whatsapp"}`,
      external: false,
    };
  }

  return {
    href: `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
    external: true,
  };
}
