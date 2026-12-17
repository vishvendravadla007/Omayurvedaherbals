import "server-only";

import { unstable_cache } from "next/cache";

import { siteConfig } from "@/config/site";
import {
  catalogueContent,
  type CatalogueCategory,
  type CatalogueImage,
  type CatalogueProduct,
} from "@/content/catalogue";
import { homeContent } from "@/content/home";
import { CACHE_TAGS } from "@/lib/cache";
import {
  resolveCuratedCategoryImage,
  resolveCuratedProductMedia,
} from "@/lib/catalogue-media";
import {
  DEFAULT_HOMEPAGE_CMS,
  type HomepageCmsContent,
  type SocialLinkItem,
} from "@/lib/data/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicAnonClient } from "@/lib/supabase/public";
import {
  isOfferActiveAt,
  resolveProductOfferPrice,
  type ActiveOfferCandidate,
} from "@/lib/validations/offer";
import type { Json, Tables } from "@/types/database";

export type StorefrontBusinessSettings = {
  businessName: string;
  logoUrl: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  address: string;
  addressLines: string[];
  mapsUrl: string;
  whatsappNumber: string;
  websiteUrl: string;
  socialLinks: SocialLinkItem[];
};

export type StorefrontActiveOffer = {
  id: string;
  title: string;
  slug: string;
  description: string;
  discountPercentage: number | null;
  promoPrice: number | null;
  bannerUrl: string | null;
  startsAt: string;
  endsAt: string | null;
  productSlugs: string[];
};

const fallbackSettings: StorefrontBusinessSettings = {
  businessName: siteConfig.name,
  logoUrl: siteConfig.brand.logo.src,
  phoneDisplay: siteConfig.contact.phone.display,
  phoneHref: siteConfig.contact.phone.href,
  email: siteConfig.contact.email.value,
  emailHref: siteConfig.contact.email.href,
  address: siteConfig.contact.address.display,
  addressLines: siteConfig.contact.address.lines,
  mapsUrl: siteConfig.contact.address.mapsUrl,
  whatsappNumber: siteConfig.contact.whatsapp.value,
  websiteUrl: siteConfig.url,
  socialLinks: siteConfig.social,
};

const fetchCachedSettings = unstable_cache(
  async (): Promise<StorefrontBusinessSettings> => {
    const supabase = createPublicAnonClient();
    if (!supabase) return fallbackSettings;

    try {
      const { data, error } = await supabase
        .from("business_settings")
        .select("*")
        .eq("id", "default")
        .maybeSingle();

      if (error || !data) return fallbackSettings;

      const phoneDigits = data.phone.replace(/[^\d+]/g, "");
      const cleanAddress = data.address.trim();
      const socialLinks: SocialLinkItem[] = Array.isArray(data.social_links)
        ? data.social_links.filter(
            (entry): entry is SocialLinkItem =>
              Boolean(entry) &&
              typeof entry === "object" &&
              !Array.isArray(entry) &&
              typeof (entry as Record<string, unknown>).label === "string" &&
              typeof (entry as Record<string, unknown>).href === "string",
          )
        : [];

      return {
        businessName: data.business_name || fallbackSettings.businessName,
        logoUrl: data.logo_url || fallbackSettings.logoUrl,
        phoneDisplay: data.phone || fallbackSettings.phoneDisplay,
        phoneHref: phoneDigits ? `tel:${phoneDigits}` : fallbackSettings.phoneHref,
        email: data.email || fallbackSettings.email,
        emailHref: data.email ? `mailto:${data.email}` : fallbackSettings.emailHref,
        address: cleanAddress || fallbackSettings.address,
        addressLines: cleanAddress
          ? cleanAddress
              .split(",")
              .map((part) => part.trim())
              .filter(Boolean)
          : fallbackSettings.addressLines,
        mapsUrl: cleanAddress
          ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cleanAddress)}`
          : fallbackSettings.mapsUrl,
        whatsappNumber:
          data.whatsapp_number.replace(/\D/g, "") ||
          fallbackSettings.whatsappNumber,
        websiteUrl: data.website_url || fallbackSettings.websiteUrl,
        socialLinks,
      };
    } catch {
      return fallbackSettings;
    }
  },
  ["storefront-business-settings"],
  { tags: [CACHE_TAGS.settings], revalidate: 300 },
);

export async function getStorefrontBusinessSettings(): Promise<StorefrontBusinessSettings> {
  if (!isSupabaseConfigured()) return fallbackSettings;
  return fetchCachedSettings();
}

const fetchCachedHomepageContent = unstable_cache(
  async (): Promise<HomepageCmsContent> => {
    const supabase = createPublicAnonClient();
    if (!supabase) return DEFAULT_HOMEPAGE_CMS;

    try {
      const { data, error } = await supabase
        .from("website_content")
        .select("content, is_published")
        .eq("key", "homepage")
        .eq("is_published", true)
        .maybeSingle();

      if (error || !data?.content || typeof data.content !== "object" || Array.isArray(data.content)) {
        return DEFAULT_HOMEPAGE_CMS;
      }

      const raw = data.content as Record<string, Json | undefined>;
      const str = (key: keyof HomepageCmsContent, fb: string) =>
        typeof raw[key] === "string" && raw[key].trim() ? (raw[key] as string) : fb;
      const bool = (key: keyof HomepageCmsContent, fb: boolean) =>
        typeof raw[key] === "boolean" ? (raw[key] as boolean) : fb;

      const featuredProductIds = Array.isArray(raw.featuredProductIds)
        ? raw.featuredProductIds.filter((item): item is string => typeof item === "string")
        : [];

      return {
        eyebrow: str("eyebrow", homeContent.hero.eyebrow),
        headline: str("headline", homeContent.hero.headline),
        supportingDescription: str(
          "supportingDescription",
          homeContent.hero.subheading,
        ),
        heroImageUrl: str("heroImageUrl", DEFAULT_HOMEPAGE_CMS.heroImageUrl),
        heroImageAlt: str("heroImageAlt", DEFAULT_HOMEPAGE_CMS.heroImageAlt),
        brandIntroEyebrow: str(
          "brandIntroEyebrow",
          homeContent.about.eyebrow,
        ),
        brandIntroTitle: str("brandIntroTitle", homeContent.about.title),
        brandIntroBody: str("brandIntroBody", homeContent.about.body),
        promotionalBannerEnabled: bool("promotionalBannerEnabled", true),
        promotionalBannerText:
          typeof raw.promotionalBannerText === "string"
            ? raw.promotionalBannerText
            : "",
        featuredProductIds,
        showCategories: bool("showCategories", true),
        showFeatured: bool("showFeatured", true),
        showOffers: bool("showOffers", true),
        showBrandIntro: bool("showBrandIntro", true),
        showContact: bool("showContact", true),
      };
    } catch {
      return DEFAULT_HOMEPAGE_CMS;
    }
  },
  ["storefront-homepage-content"],
  { tags: [CACHE_TAGS.content], revalidate: 300 },
);

export async function getStorefrontHomepageContent(): Promise<HomepageCmsContent> {
  if (!isSupabaseConfigured()) return DEFAULT_HOMEPAGE_CMS;
  return fetchCachedHomepageContent();
}

type DbProductRow = Tables<"products"> & {
  category: Pick<Tables<"categories">, "id" | "name" | "slug"> | null;
  images: Tables<"product_images">[];
};

type DbOfferRow = Tables<"offers"> & {
  products: Array<{
    product_id: string;
    promo_price: number | null;
  }>;
};

export type StorefrontCatalogueData = {
  categories: CatalogueCategory[];
  products: CatalogueProduct[];
  activeOffers: StorefrontActiveOffer[];
};

const fallbackCatalogue: StorefrontCatalogueData = {
  categories: catalogueContent.categories,
  products: catalogueContent.products.map((item) => ({
    ...item,
    isFeatured: homeContent.collection.featuredSlugs.includes(
      item.slug as (typeof homeContent.collection.featuredSlugs)[number],
    ),
    availability: "in_stock",
  })),
  activeOffers: [],
};

function readStringSpec(
  specifications: Json,
  key: string,
  fallback: string,
): string {
  if (!specifications || typeof specifications !== "object" || Array.isArray(specifications)) {
    return fallback;
  }
  const value = (specifications as Record<string, Json | undefined>)[key];
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

const fetchCachedCatalogue = unstable_cache(
  async (): Promise<StorefrontCatalogueData> => {
    const supabase = createPublicAnonClient();
    if (!supabase) return fallbackCatalogue;

    try {
      const [{ data: categoriesData, error: catError }, { data: productsData, error: prodError }, { data: offersData }] =
        await Promise.all([
          supabase
            .from("categories")
            .select("*")
            .eq("is_published", true)
            .order("sort_order", { ascending: true }),
          supabase
            .from("products")
            .select("*, category:categories(id, name, slug), images:product_images(*)")
            .eq("is_published", true)
            .order("sort_order", { ascending: true })
            .order("created_at", { ascending: false }),
          supabase
            .from("offers")
            .select("*, products:offer_products(product_id, promo_price)")
            .eq("is_active", true)
            .order("created_at", { ascending: false }),
        ]);

      if (catError || prodError) {
        return fallbackCatalogue;
      }

      const rawCategories = categoriesData ?? [];
      const rawProducts = (productsData ?? []) as unknown as DbProductRow[];
      const rawOffers = (offersData ?? []) as unknown as DbOfferRow[];

      // If database has not been seeded yet, return verified fallback catalogue
      // only when zero categories AND zero products exist.
      if (rawCategories.length === 0 && rawProducts.length === 0) {
        return fallbackCatalogue;
      }

      const now = new Date();
      const currentlyActiveOffers = rawOffers.filter((offer) =>
        isOfferActiveAt(
          {
            isActive: offer.is_active,
            startsAt: offer.starts_at,
            endsAt: offer.ends_at,
          },
          now,
        ),
      );

      const categoryMap = new Map<string, Tables<"categories">>();
      for (const cat of rawCategories) {
        categoryMap.set(cat.id, cat);
      }

      const productSlugById = new Map<string, string>();
      for (const p of rawProducts) {
        productSlugById.set(p.id, p.slug);
      }

      const products: CatalogueProduct[] = rawProducts.map((row) => {
        const sortedImages = [...(row.images ?? [])].sort(
          (a, b) =>
            Number(b.is_primary) - Number(a.is_primary) ||
            a.sort_order - b.sort_order,
        );

        const mappedImages: CatalogueImage[] = sortedImages.map((img) => ({
          src: img.secure_url,
          alt: img.alt_text,
        }));

        // Local catalogue rows (including the legacy flat cut-out paths) use
        // the curated enhanced packshots, studio packshots and gallery panels.
        // Admin-managed external images are left untouched.
        const curatedMedia = resolveCuratedProductMedia(
          row.slug,
          row.primary_image_url,
          mappedImages,
        );

        const storedPrimaryImage: CatalogueImage = mappedImages[0] ?? {
          src:
            row.primary_image_url ||
            curatedMedia?.image.src ||
            "/images/products/ashwagandha/packshot.webp",
          alt: row.name,
        };

        const primaryImage: CatalogueImage =
          curatedMedia?.image ?? storedPrimaryImage;
        const galleryImages: CatalogueImage[] =
          curatedMedia?.images ??
          (mappedImages.length > 0 ? mappedImages : [storedPrimaryImage]);

        // Gather applicable offers + manual product.discounted_price
        const offerCandidates: ActiveOfferCandidate[] = [];

        if (
          row.discounted_price !== null &&
          row.price > 0 &&
          row.discounted_price > 0 &&
          row.discounted_price < row.price
        ) {
          offerCandidates.push({
            id: `product-discount-${row.id}`,
            title: "Special Price",
            discountPercentage: null,
            promoPrice: Number(row.discounted_price),
            startsAt: row.created_at,
            endsAt: null,
            isActive: true,
          });
        }

        for (const offer of currentlyActiveOffers) {
          const match = (offer.products ?? []).find(
            (link) => link.product_id === row.id,
          );
          if (match) {
            offerCandidates.push({
              id: offer.id,
              title: offer.title,
              discountPercentage:
                offer.discount_percentage !== null
                  ? Number(offer.discount_percentage)
                  : null,
              promoPrice:
                offer.promo_price !== null ? Number(offer.promo_price) : null,
              productOverridePrice:
                match.promo_price !== null ? Number(match.promo_price) : null,
              startsAt: offer.starts_at,
              endsAt: offer.ends_at,
              isActive: offer.is_active,
            });
          }
        }

        const resolvedOffer = resolveProductOfferPrice(
          Number(row.price),
          offerCandidates,
          now,
        );

        const categorySlug = row.category?.slug ?? "uncategorized";
        const categoryName = row.category?.name ?? "Ayurvedic Range";

        return {
          id: row.id,
          slug: row.slug,
          name: row.name,
          categoryId: categorySlug,
          categoryName,
          format: readStringSpec(row.specifications, "format", categoryName),
          pack:
            row.net_quantity ||
            readStringSpec(row.specifications, "pack", "Pack"),
          price: Number(row.price),
          promotionalPrice: resolvedOffer?.promotionalPrice,
          offerBadge: resolvedOffer?.savingsBadge,
          availability: row.availability,
          isFeatured: row.is_featured,
          summary: row.short_description,
          description: row.description,
          ingredients: row.ingredients?.length ? row.ingredients : undefined,
          usageInstructions: row.usage_instructions || undefined,
          manufacturerInformation: row.manufacturer_information || undefined,
          seoTitle: row.seo_title || undefined,
          seoDescription: row.seo_description || undefined,
          image: primaryImage,
          images: galleryImages,
          cardImage: curatedMedia?.cardImage,
        };
      });

      const categories: CatalogueCategory[] = rawCategories.map((cat) => {
        const firstProductImg = products.find(
          (p) => p.categoryId === cat.slug,
        )?.image.src;
        return {
          id: cat.slug,
          name: cat.name,
          description: cat.description ?? "",
          imageSrc: resolveCuratedCategoryImage(
            cat.image_url,
            firstProductImg ??
              "/images/products/ashwagandha/packshot.webp",
          ),
        };
      });

      const activeOffers: StorefrontActiveOffer[] = currentlyActiveOffers.map(
        (offer) => ({
          id: offer.id,
          title: offer.title,
          slug: offer.slug,
          description: offer.description,
          discountPercentage:
            offer.discount_percentage !== null
              ? Number(offer.discount_percentage)
              : null,
          promoPrice:
            offer.promo_price !== null ? Number(offer.promo_price) : null,
          bannerUrl: offer.banner_url,
          startsAt: offer.starts_at,
          endsAt: offer.ends_at,
          productSlugs: (offer.products ?? [])
            .map((link) => productSlugById.get(link.product_id))
            .filter((slug): slug is string => Boolean(slug)),
        }),
      );

      return { categories, products, activeOffers };
    } catch {
      return fallbackCatalogue;
    }
  },
  ["storefront-catalogue-and-offers"],
  { tags: [CACHE_TAGS.catalogue, CACHE_TAGS.offers], revalidate: 60 },
);

export async function getStorefrontCatalogue(): Promise<StorefrontCatalogueData> {
  if (!isSupabaseConfigured()) return fallbackCatalogue;
  return fetchCachedCatalogue();
}
