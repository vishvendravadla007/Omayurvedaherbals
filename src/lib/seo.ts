import { formatPrice, type CatalogueProduct } from "@/content/catalogue";
import { getEffectiveUnitPrice } from "@/lib/checkout";

export type SeoBusinessInfo = {
  businessName: string;
  url: string;
  logoUrl: string;
  description: string;
  phoneDisplay: string;
  email: string;
  socialLinks?: { label: string; href: string }[];
};

export function toAbsoluteUrl(pathOrUrl: string, baseUrl: string): string {
  const trimmed = pathOrUrl.trim();
  const base = baseUrl.replace(/\/$/, "");
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `${base}${trimmed.startsWith("/") ? "" : "/"}${trimmed}`;
}

export function cleanProductMetaDescription(
  product: CatalogueProduct,
  brandName: string,
): string {
  const rawSeo = product.seoDescription?.trim();
  if (rawSeo && !/whatsapp/i.test(rawSeo)) {
    return rawSeo;
  }

  const effectivePrice = getEffectiveUnitPrice(product);
  const packDetail = product.pack ? ` (${product.pack})` : "";
  if (effectivePrice > 0) {
    return `${product.name}${packDetail} from ${brandName} (${formatPrice(
      effectivePrice,
    )}). View product packaging details and submit an order request online.`;
  }

  return `${product.name}${packDetail} from ${brandName}. View product packaging details and contact us for pricing.`;
}

export function buildOrganizationJsonLd(business: SeoBusinessInfo) {
  const base = business.url.replace(/\/$/, "");
  const sameAs = (business.socialLinks ?? [])
    .map((link) => link.href.trim())
    .filter((href) => /^https?:\/\//i.test(href));

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: business.businessName,
    url: base,
    logo: toAbsoluteUrl(business.logoUrl, base),
    description: business.description,
    telephone: business.phoneDisplay,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kanteshwar, Near TRS Bhavan",
      addressLocality: "Nizamabad",
      addressRegion: "Telangana",
      postalCode: "503002",
      addressCountry: "IN",
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteJsonLd(business: Pick<SeoBusinessInfo, "businessName" | "url">) {
  const base = business.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${base}/#website`,
    name: business.businessName,
    url: base,
    publisher: {
      "@id": `${base}/#organization`,
    },
  };
}

function mapSchemaAvailability(
  availability?: CatalogueProduct["availability"],
): string {
  if (availability === "out_of_stock") return "https://schema.org/OutOfStock";
  if (availability === "preorder") return "https://schema.org/PreOrder";
  return "https://schema.org/InStock";
}

export function buildProductJsonLd(
  product: CatalogueProduct,
  business: Pick<SeoBusinessInfo, "businessName" | "url">,
) {
  const base = business.url.replace(/\/$/, "");
  const productUrl = `${base}/products/${product.slug}`;
  const imageSet = new Set<string>();
  for (const candidate of [
    product.cardImage,
    product.image.src,
    ...(product.images ?? []).slice(0, 3).map((img) => img.src),
  ]) {
    if (candidate?.trim()) {
      imageSet.add(toAbsoluteUrl(candidate, base));
    }
  }

  const effectivePrice = getEffectiveUnitPrice(product);
  const description = cleanProductMetaDescription(product, business.businessName);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.name,
    description,
    url: productUrl,
    image: [...imageSet],
    brand: {
      "@type": "Brand",
      name: business.businessName,
    },
    category: product.categoryName,
    ...(effectivePrice > 0
      ? {
          offers: {
            "@type": "Offer",
            url: productUrl,
            priceCurrency: "INR",
            price: String(effectivePrice),
            availability: mapSchemaAvailability(product.availability),
            seller: {
              "@type": "Organization",
              name: business.businessName,
              url: base,
            },
          },
        }
      : {}),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
