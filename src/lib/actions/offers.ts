"use server";

import { revalidatePath } from "next/cache";

import { logAdminActivity } from "@/lib/audit";
import { requireAdminOrThrow } from "@/lib/auth/admin";
import { CACHE_TAGS, revalidateStorefront } from "@/lib/cache";
import { deleteProductImage } from "@/lib/cloudinary";
import { isCloudinaryConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import {
  offerFormSchema,
  validateOfferAgainstProducts,
  type OfferFormValues,
} from "@/lib/validations/offer";

type ActionResult = {
  ok: boolean;
  error?: string;
};

export async function saveOfferAction(
  id: string | null,
  rawInput: OfferFormValues,
): Promise<ActionResult> {
  try {
    const { user } = await requireAdminOrThrow();
    const parsed = offerFormSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Check the offer fields.",
      };
    }

    const data = parsed.data;
    const supabase = await createClient();

    if (data.productIds.length > 0) {
      const { data: selectedProducts } = await supabase
        .from("products")
        .select("id, name, price")
        .in("id", data.productIds);

      const priceError = validateOfferAgainstProducts(
        {
          pricingMode: data.pricingMode,
          promoPrice: data.promoPrice,
          discountPercentage: data.discountPercentage,
        },
        selectedProducts ?? [],
      );

      if (priceError) {
        return { ok: false, error: priceError };
      }
    }

    const offerRow = {
      title: data.title,
      slug: data.slug,
      description: data.description,
      discount_percentage:
        data.pricingMode === "percentage" ? data.discountPercentage : null,
      promo_price: data.pricingMode === "promo_price" ? data.promoPrice : null,
      banner_url: data.bannerUrl || null,
      banner_public_id: data.bannerPublicId || null,
      starts_at: new Date(data.startsAt).toISOString(),
      ends_at: data.endsAt ? new Date(data.endsAt).toISOString() : null,
      is_active: data.isActive,
    };

    let offerId = id;

    if (id) {
      const { error } = await supabase.from("offers").update(offerRow).eq("id", id);
      if (error) {
        return {
          ok: false,
          error:
            error.code === "23505"
              ? "Another offer already uses this URL slug."
              : `Could not update offer: ${error.message}`,
        };
      }
    } else {
      const { data: inserted, error } = await supabase
        .from("offers")
        .insert({
          ...offerRow,
          created_by: user.id,
        })
        .select("id")
        .single();

      if (error || !inserted) {
        return {
          ok: false,
          error:
            error?.code === "23505"
              ? "An offer with this URL slug already exists."
              : `Could not create offer: ${error?.message ?? "Unknown error"}`,
        };
      }
      offerId = inserted.id;
    }

    if (!offerId) {
      return { ok: false, error: "Offer ID missing after save." };
    }

    await supabase.from("offer_products").delete().eq("offer_id", offerId);

    if (data.productIds.length > 0) {
      const { error: linkError } = await supabase.from("offer_products").insert(
        data.productIds.map((productId) => ({
          offer_id: offerId!,
          product_id: productId,
          promo_price:
            data.pricingMode === "promo_price" ? data.promoPrice : null,
        })),
      );

      if (linkError) {
        return {
          ok: false,
          error: `Offer saved, but product linking failed: ${linkError.message}`,
        };
      }
    }

    await logAdminActivity({
      actorId: user.id,
      action: id ? "offer.update" : "offer.create",
      entityType: "offer",
      entityId: offerId,
      metadata: {
        title: data.title,
        isActive: data.isActive,
        productCount: data.productIds.length,
      },
    });

    revalidateStorefront([CACHE_TAGS.offers, CACHE_TAGS.catalogue]);
    revalidatePath("/admin/offers");
    revalidatePath("/admin");

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Could not save offer.",
    };
  }
}

export async function toggleOfferActiveAction(
  id: string,
  isActive: boolean,
): Promise<ActionResult> {
  try {
    const { user } = await requireAdminOrThrow();
    const supabase = await createClient();
    const { error } = await supabase
      .from("offers")
      .update({ is_active: isActive })
      .eq("id", id);

    if (error) {
      return { ok: false, error: "Could not update offer status." };
    }

    await logAdminActivity({
      actorId: user.id,
      action: isActive ? "offer.activate" : "offer.deactivate",
      entityType: "offer",
      entityId: id,
    });

    revalidateStorefront([CACHE_TAGS.offers, CACHE_TAGS.catalogue]);
    revalidatePath("/admin/offers");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Action failed.",
    };
  }
}

export async function deleteOfferAction(id: string): Promise<ActionResult> {
  try {
    const { user } = await requireAdminOrThrow();
    const supabase = await createClient();

    const { data: existing } = await supabase
      .from("offers")
      .select("banner_public_id")
      .eq("id", id)
      .maybeSingle();

    const { error } = await supabase.from("offers").delete().eq("id", id);
    if (error) {
      return { ok: false, error: "Could not delete offer." };
    }

    if (existing?.banner_public_id && isCloudinaryConfigured()) {
      await deleteProductImage(existing.banner_public_id).catch(() => {});
    }

    await logAdminActivity({
      actorId: user.id,
      action: "offer.delete",
      entityType: "offer",
      entityId: id,
    });

    revalidateStorefront([CACHE_TAGS.offers, CACHE_TAGS.catalogue]);
    revalidatePath("/admin/offers");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Unable to delete offer.",
    };
  }
}
