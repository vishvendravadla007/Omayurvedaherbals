import "server-only";

import { sanitizePostgrestSearch } from "@/lib/security";
import { createClient } from "@/lib/supabase/server";
import type { EnquiryStatus, Json, Tables } from "@/types/database";

export type CategoryWithCount = Tables<"categories"> & {
  productCount: number;
};

export type ProductWithRelations = Tables<"products"> & {
  category: Pick<Tables<"categories">, "id" | "name" | "slug"> | null;
  images: Tables<"product_images">[];
};

export type OfferWithProducts = Tables<"offers"> & {
  products: Array<{
    product_id: string;
    promo_price: number | null;
    product: Pick<
      Tables<"products">,
      "id" | "name" | "slug" | "price" | "is_published"
    > | null;
  }>;
};

export type EnquiryWithProduct = Tables<"enquiries"> & {
  product: Pick<Tables<"products">, "id" | "name" | "slug"> | null;
};

export type ActivityLogWithActor = Tables<"admin_activity_logs"> & {
  actor: Pick<Tables<"profiles">, "full_name" | "email"> | null;
};

export type HomepageCmsContent = {
  eyebrow: string;
  headline: string;
  supportingDescription: string;
  heroImageUrl: string;
  heroImageAlt: string;
  brandIntroEyebrow: string;
  brandIntroTitle: string;
  brandIntroBody: string;
  promotionalBannerEnabled: boolean;
  promotionalBannerText: string;
  featuredProductIds: string[];
  showCategories: boolean;
  showFeatured: boolean;
  showOffers: boolean;
  showBrandIntro: boolean;
  showContact: boolean;
};

export const DEFAULT_HOMEPAGE_CMS: HomepageCmsContent = {
  eyebrow: "OM AYURVEDA HERBALS",
  headline: "Ayurvedic & Herbal Formulations for Everyday Care",
  supportingDescription:
    "Explore eighteen Ayurvedic and herbal products across capsules, tablets, oils, syrups, and powders — presented in their original packaging with clear INR pricing and simple online ordering.",
  heroImageUrl: "/images/products/ashwagandha/packshot.webp",
  heroImageAlt: "OM AYURVEDA HERBALS Ashwagandha Capsules bottle",
  brandIntroEyebrow: "About OM AYURVEDA HERBALS",
  brandIntroTitle: "Authentic Packaging & Direct Customer Care",
  brandIntroBody:
    "Based in Nizamabad, Telangana, OM AYURVEDA HERBALS offers a range of capsules, tablets, external-use oils, syrups, and herbal blends. Every product on our website is shown with its packaging photograph, clear pricing in INR, and simple online ordering.",
  promotionalBannerEnabled: true,
  promotionalBannerText: "",
  featuredProductIds: [],
  showCategories: true,
  showFeatured: true,
  showOffers: true,
  showBrandIntro: true,
  showContact: true,
};

export type AdminOverviewMetrics = {
  totalProducts: number;
  activeProducts: number;
  outOfStockProducts: number;
  activePromotions: number;
  newEnquiries: number;
  totalEnquiries: number;
  categoryBreakdown: Array<{ name: string; count: number }>;
  enquiryStatusBreakdown: Array<{ status: string; label: string; count: number }>;
  recentActivity: ActivityLogWithActor[];
};

const ENQUIRY_STATUS_LABELS: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  order_confirmed: "Order confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
  in_progress: "In progress",
  resolved: "Resolved",
  archived: "Archived",
};

export function isOfferCurrentlyActive(
  offer: Pick<Tables<"offers">, "is_active" | "starts_at" | "ends_at">,
  now = new Date(),
): boolean {
  if (!offer.is_active) return false;
  const startsAt = new Date(offer.starts_at);
  if (Number.isNaN(startsAt.getTime()) || startsAt > now) return false;
  if (offer.ends_at) {
    const endsAt = new Date(offer.ends_at);
    if (!Number.isNaN(endsAt.getTime()) && endsAt <= now) return false;
  }
  return true;
}

export async function getAdminOverviewData(): Promise<AdminOverviewMetrics> {
  const supabase = await createClient();

  const [
    { data: products = [] },
    { data: categories = [] },
    { data: offers = [] },
    { data: enquiries = [] },
    { data: logs = [] },
  ] = await Promise.all([
    supabase
      .from("products")
      .select("id, category_id, is_published, availability"),
    supabase
      .from("categories")
      .select("id, name, sort_order")
      .order("sort_order", { ascending: true }),
    supabase
      .from("offers")
      .select("id, is_active, starts_at, ends_at"),
    supabase.from("enquiries").select("id, status"),
    supabase
      .from("admin_activity_logs")
      .select(
        "id, actor_id, action, entity_type, entity_id, metadata, created_at, actor:profiles(full_name, email)",
      )
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  const safeProducts = products ?? [];
  const safeCategories = categories ?? [];
  const safeOffers = offers ?? [];
  const safeEnquiries = enquiries ?? [];
  const safeLogs = (logs ?? []) as unknown as ActivityLogWithActor[];

  const totalProducts = safeProducts.length;
  const activeProducts = safeProducts.filter((p) => p.is_published).length;
  const outOfStockProducts = safeProducts.filter(
    (p) => p.availability === "out_of_stock",
  ).length;

  const now = new Date();
  const activePromotions = safeOffers.filter((offer) =>
    isOfferCurrentlyActive(offer, now),
  ).length;

  const newEnquiries = safeEnquiries.filter((e) => e.status === "new").length;

  const categoryCounts = new Map<string, number>();
  for (const product of safeProducts) {
    if (product.category_id) {
      categoryCounts.set(
        product.category_id,
        (categoryCounts.get(product.category_id) ?? 0) + 1,
      );
    }
  }

  const categoryBreakdown = safeCategories.map((cat) => ({
    name: cat.name,
    count: categoryCounts.get(cat.id) ?? 0,
  }));

  const statusCounts = new Map<string, number>();
  for (const enquiry of safeEnquiries) {
    statusCounts.set(
      enquiry.status,
      (statusCounts.get(enquiry.status) ?? 0) + 1,
    );
  }

  const orderedStatuses = [
    "new",
    "contacted",
    "order_confirmed",
    "completed",
    "cancelled",
    ...["in_progress", "resolved", "archived"].filter(
      (legacy) => (statusCounts.get(legacy) ?? 0) > 0,
    ),
  ];
  const enquiryStatusBreakdown = orderedStatuses.map((status) => ({
    status,
    label: ENQUIRY_STATUS_LABELS[status] ?? status,
    count: statusCounts.get(status) ?? 0,
  }));

  return {
    totalProducts,
    activeProducts,
    outOfStockProducts,
    activePromotions,
    newEnquiries,
    totalEnquiries: safeEnquiries.length,
    categoryBreakdown,
    enquiryStatusBreakdown,
    recentActivity: safeLogs,
  };
}

export async function getAdminCategories(): Promise<CategoryWithCount[]> {
  const supabase = await createClient();
  const [{ data: categories }, { data: products }] = await Promise.all([
    supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true }),
    supabase.from("products").select("id, category_id"),
  ]);

  const counts = new Map<string, number>();
  for (const p of products ?? []) {
    if (p.category_id) {
      counts.set(p.category_id, (counts.get(p.category_id) ?? 0) + 1);
    }
  }

  return (categories ?? []).map((category) => ({
    ...category,
    productCount: counts.get(category.id) ?? 0,
  }));
}

export async function getAdminProducts(filters?: {
  search?: string;
  categoryId?: string;
  status?: "all" | "published" | "draft";
}): Promise<ProductWithRelations[]> {
  const supabase = await createClient();
  let query = supabase
    .from("products")
    .select(
      "*, category:categories(id, name, slug), images:product_images(*)",
    )
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (filters?.categoryId && filters.categoryId !== "all") {
    query = query.eq("category_id", filters.categoryId);
  }
  if (filters?.status === "published") {
    query = query.eq("is_published", true);
  } else if (filters?.status === "draft") {
    query = query.eq("is_published", false);
  }
  if (filters?.search?.trim()) {
    const sanitized = sanitizePostgrestSearch(filters.search);
    if (sanitized) {
      const pattern = `%${sanitized}%`;
      query = query.or(`name.ilike.${pattern},slug.ilike.${pattern}`);
    }
  }

  const { data } = await query;
  const rows = (data ?? []) as unknown as ProductWithRelations[];

  return rows.map((row) => ({
    ...row,
    images: [...(row.images ?? [])].sort(
      (a, b) =>
        Number(b.is_primary) - Number(a.is_primary) ||
        a.sort_order - b.sort_order,
    ),
  }));
}

export async function getAdminProductById(
  id: string,
): Promise<ProductWithRelations | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(
      "*, category:categories(id, name, slug), images:product_images(*)",
    )
    .eq("id", id)
    .maybeSingle();

  if (!data) return null;
  const row = data as unknown as ProductWithRelations;
  return {
    ...row,
    images: [...(row.images ?? [])].sort(
      (a, b) =>
        Number(b.is_primary) - Number(a.is_primary) ||
        a.sort_order - b.sort_order,
    ),
  };
}

export async function getAdminOffers(): Promise<OfferWithProducts[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("offers")
    .select(
      "*, products:offer_products(product_id, promo_price, product:products(id, name, slug, price, is_published))",
    )
    .order("created_at", { ascending: false });

  return (data ?? []) as unknown as OfferWithProducts[];
}

export async function getAdminOfferById(
  id: string,
): Promise<OfferWithProducts | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("offers")
    .select(
      "*, products:offer_products(product_id, promo_price, product:products(id, name, slug, price, is_published))",
    )
    .eq("id", id)
    .maybeSingle();

  return (data as unknown as OfferWithProducts) ?? null;
}

export async function getAdminEnquiries(filters?: {
  status?: string;
  search?: string;
}): Promise<EnquiryWithProduct[]> {
  const supabase = await createClient();
  let query = supabase
    .from("enquiries")
    .select("*, product:products(id, name, slug)")
    .order("created_at", { ascending: false });

  if (filters?.status && filters.status !== "all") {
    query = query.eq("status", filters.status as EnquiryStatus);
  }

  if (filters?.search?.trim()) {
    const sanitized = sanitizePostgrestSearch(filters.search);
    if (sanitized) {
      const pattern = `%${sanitized}%`;
      query = query.or(
        `name.ilike.${pattern},phone.ilike.${pattern},email.ilike.${pattern},message.ilike.${pattern}`,
      );
    }
  }

  const { data } = await query;
  return (data ?? []) as unknown as EnquiryWithProduct[];
}

function parseBooleanFlag(value: Json | undefined, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function parseStringField(value: Json | undefined, fallback: string): string {
  return typeof value === "string" ? value : fallback;
}

export async function getAdminHomepageContent(): Promise<HomepageCmsContent> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("website_content")
    .select("content")
    .eq("key", "homepage")
    .maybeSingle();

  const raw =
    data?.content && typeof data.content === "object" && !Array.isArray(data.content)
      ? (data.content as Record<string, Json | undefined>)
      : {};

  const featuredIds = Array.isArray(raw.featuredProductIds)
    ? raw.featuredProductIds.filter((item): item is string => typeof item === "string")
    : [];

  return {
    eyebrow: parseStringField(raw.eyebrow, DEFAULT_HOMEPAGE_CMS.eyebrow),
    headline: parseStringField(raw.headline, DEFAULT_HOMEPAGE_CMS.headline),
    supportingDescription: parseStringField(
      raw.supportingDescription,
      DEFAULT_HOMEPAGE_CMS.supportingDescription,
    ),
    heroImageUrl: parseStringField(
      raw.heroImageUrl,
      DEFAULT_HOMEPAGE_CMS.heroImageUrl,
    ),
    heroImageAlt: parseStringField(
      raw.heroImageAlt,
      DEFAULT_HOMEPAGE_CMS.heroImageAlt,
    ),
    brandIntroEyebrow: parseStringField(
      raw.brandIntroEyebrow,
      DEFAULT_HOMEPAGE_CMS.brandIntroEyebrow,
    ),
    brandIntroTitle: parseStringField(
      raw.brandIntroTitle,
      DEFAULT_HOMEPAGE_CMS.brandIntroTitle,
    ),
    brandIntroBody: parseStringField(
      raw.brandIntroBody,
      DEFAULT_HOMEPAGE_CMS.brandIntroBody,
    ),
    promotionalBannerEnabled: parseBooleanFlag(
      raw.promotionalBannerEnabled,
      DEFAULT_HOMEPAGE_CMS.promotionalBannerEnabled,
    ),
    promotionalBannerText: parseStringField(
      raw.promotionalBannerText,
      DEFAULT_HOMEPAGE_CMS.promotionalBannerText,
    ),
    featuredProductIds: featuredIds,
    showCategories: parseBooleanFlag(
      raw.showCategories,
      DEFAULT_HOMEPAGE_CMS.showCategories,
    ),
    showFeatured: parseBooleanFlag(
      raw.showFeatured,
      DEFAULT_HOMEPAGE_CMS.showFeatured,
    ),
    showOffers: parseBooleanFlag(
      raw.showOffers,
      DEFAULT_HOMEPAGE_CMS.showOffers,
    ),
    showBrandIntro: parseBooleanFlag(
      raw.showBrandIntro,
      DEFAULT_HOMEPAGE_CMS.showBrandIntro,
    ),
    showContact: parseBooleanFlag(
      raw.showContact,
      DEFAULT_HOMEPAGE_CMS.showContact,
    ),
  };
}

export type SocialLinkItem = {
  label: string;
  href: string;
};

export type AdminBusinessSettings = {
  business_name: string;
  logo_url: string;
  logo_public_id: string | null;
  phone: string;
  email: string;
  address: string;
  whatsapp_number: string;
  website_url: string;
  social_links: SocialLinkItem[];
};

export const DEFAULT_BUSINESS_SETTINGS: AdminBusinessSettings = {
  business_name: "OM AYURVEDA HERBALS",
  logo_url: "/images/logo/omayurveda-logo.png",
  logo_public_id: null,
  phone: "+91 98488 78029",
  email: "omayurvedah@gmail.com",
  address:
    "OM AYURVEDA HERBALS, Kanteshwar, Near TRS Bhavan, Nizamabad, Telangana - 503002, India.",
  whatsapp_number: "919848878029",
  website_url: "https://omayurvedaherbals.xyz",
  social_links: [],
};

export async function getAdminBusinessSettings(): Promise<AdminBusinessSettings> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("business_settings")
    .select("*")
    .eq("id", "default")
    .maybeSingle();

  if (!data) {
    return DEFAULT_BUSINESS_SETTINGS;
  }

  const rawSocial = Array.isArray(data.social_links) ? data.social_links : [];
  const socialLinks: SocialLinkItem[] = [];
  for (const entry of rawSocial) {
    if (
      entry &&
      typeof entry === "object" &&
      !Array.isArray(entry) &&
      typeof entry.label === "string" &&
      typeof entry.href === "string"
    ) {
      socialLinks.push({ label: entry.label, href: entry.href });
    }
  }

  return {
    business_name: data.business_name,
    logo_url: data.logo_url,
    logo_public_id: data.logo_public_id,
    phone: data.phone,
    email: data.email,
    address: data.address,
    whatsapp_number: data.whatsapp_number,
    website_url: data.website_url,
    social_links: socialLinks,
  };
}
