import { siteConfig } from "@/config/site";

const DEFAULT_MESSAGE =
  "Hello OM AYURVEDA HERBALS, I would like to know more about your products and place an order.";

export function getWhatsAppNumber(override?: string): string {
  const candidate = (override ?? siteConfig.contact.whatsapp.value).replace(
    /\D/g,
    "",
  );
  return candidate || siteConfig.contact.whatsapp.value.replace(/\D/g, "");
}

export function isWhatsAppConfigured(override?: string): boolean {
  return getWhatsAppNumber(override).length >= 8;
}

export function buildWhatsAppMessage(
  options: {
    productName?: string;
    price?: string;
    context?: string;
    businessName?: string;
  } = {},
): string {
  const brand = options.businessName || "OM AYURVEDA HERBALS";

  if (options.productName) {
    const priceNote = options.price ? ` (${options.price})` : "";
    return `Hello ${brand}, I would like to order / enquire about ${options.productName}${priceNote}. Please share availability and ordering details.`;
  }

  if (options.context) {
    return `Hello ${brand}, I would like to enquire about ${options.context}.`;
  }

  return DEFAULT_MESSAGE.replace("OM AYURVEDA HERBALS", brand);
}

export type EnquiryLink = {
  href: string;
  external: boolean;
};

export function getWhatsAppEnquiryLink(
  options: {
    productName?: string;
    price?: string;
    context?: string;
    whatsappNumber?: string;
    businessName?: string;
  } = {},
): EnquiryLink {
  const number = getWhatsAppNumber(options.whatsappNumber);
  const message = buildWhatsAppMessage(options);

  if (!isWhatsAppConfigured(options.whatsappNumber)) {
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
