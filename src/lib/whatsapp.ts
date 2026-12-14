import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/utils";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function productEnquiryUrl(product: {
  name: string;
  price: number;
  priceConfirmed: boolean;
}): string {
  const priceText = product.priceConfirmed
    ? ` (MRP ${formatPrice(product.price)})`
    : "";

  return whatsappUrl(
    `Hello OM Ayurveda Herbals, I would like to enquire about ${product.name}${priceText}. Could you please share availability and more details?`,
  );
}

export function productEnquiryUrlByName(
  name: string,
  price?: number,
): string {
  const priceText =
    typeof price === "number" ? ` (MRP ${formatPrice(price)})` : "";

  return whatsappUrl(
    `Hello OM Ayurveda Herbals, I would like to enquire about ${name}${priceText}. Could you please share availability and more details?`,
  );
}
