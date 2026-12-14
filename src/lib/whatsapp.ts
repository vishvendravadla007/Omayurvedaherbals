import { siteConfig } from "@/config/site";

const DEFAULT_MESSAGE =
  "Hello OM AYURVEDA HERBALS, I would like to know more about your products and place an order.";

export function getWhatsAppNumber(): string {
  return siteConfig.contact.whatsapp.value.replace(/\D/g, "");
}

export function isWhatsAppConfigured(): boolean {
  return getWhatsAppNumber().length >= 8;
}

export function buildWhatsAppMessage(
  options: { productName?: string; price?: string; context?: string } = {},
): string {
  if (options.productName) {
    const priceNote = options.price ? ` (${options.price})` : "";
    return `Hello OM AYURVEDA HERBALS, I would like to order / enquire about ${options.productName}${priceNote}. Please share availability and ordering details.`;
  }

  if (options.context) {
    return `Hello OM AYURVEDA HERBALS, I would like to enquire about ${options.context}.`;
  }

  return DEFAULT_MESSAGE;
}

export type EnquiryLink = {
  href: string;
  external: boolean;
};

export function getWhatsAppEnquiryLink(
  options: { productName?: string; price?: string; context?: string } = {},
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
