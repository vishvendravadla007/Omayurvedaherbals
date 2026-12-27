"use server";

import { revalidatePath } from "next/cache";

import { logAdminActivity } from "@/lib/audit";
import { requireAdminOrThrow } from "@/lib/auth/admin";
import { CACHE_TAGS, revalidateStorefront } from "@/lib/cache";
import { deleteProductImage } from "@/lib/cloudinary";
import { isCloudinaryConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import {
  productFormSchema,
  type ProductFormValues,
} from "@/lib/validations/product";

type ActionResult = {
  ok: boolean;
  id?: string;
  error?: string;
};

export async function saveProductAction(
  id: string | null,
  rawInput: ProductFormValues,
): Promise<ActionResult> {
  try {
    const { user } = await requireAdminOrThrow();
    const parsed = productFormSchema.safeParse(rawInput);

    if (!parsed.success) {
      return {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Check the product fields.",
      };
    }

    const data = parsed.data;
    const supabase = await createClient();

    const specObject: Record<string, string> = {};
    for (const item of data.specifications) {
      specObject[item.label.trim()] = item.value.trim();
    }

    const normalizedImages = data.images.map((img, index) => ({
      ...img,
      sortOrder: index,
      isPrimary:
        data.images.some((candidate) => candidate.isPrimary)
          ? img.isPrimary
          : index === 0,
    }));

    const primaryCloudUrl =
      normalizedImages.find((img) => img.isPrimary)?.secureUrl ??
      normalizedImages[0]?.secureUrl ??
      null;

    const productRow = {
      category_id: data.categoryId || null,
      name: data.name,
      slug: data.slug,
      short_description: data.shortDescription,
      description: data.description,
      price: data.price,
      discounted_price: data.discountedPrice,
      primary_image_url: primaryCloudUrl ?? data.primaryImageUrl ?? null,
      ingredients: data.ingredients,
      specifications: specObject,
      usage_instructions: data.usageInstructions || null,
      net_quantity: data.netQuantity || null,
      manufacturer_information: data.manufacturerInformation || null,
      availability: data.availability,
      sort_order: data.sortOrder,
      is_featured: data.isFeatured,
      is_published: data.isPublished,
      seo_title: data.seoTitle || null,
      seo_description: data.seoDescription || null,
    };

    let savedId = id;

    if (id) {
      const { error } = await supabase
        .from("products")
        .update(productRow)
        .eq("id", id);

      if (error) {
        console.error("Product update failed:", error);
        return {
          ok: false,
          error:
            error.code === "23505"
              ? "Another product already uses this URL slug."
              : "Could not update product. Please try again.",
        };
      }
    } else {
      const { data: inserted, error } = await supabase
        .from("products")
        .insert({
          ...productRow,
          created_by: user.id,
        })
        .select("id")
        .single();

      if (error || !inserted) {
        console.error("Product create failed:", error);
        return {
          ok: false,
          error:
            error?.code === "23505"
              ? "A product with this URL slug already exists."
              : "Could not create product. Please try again.",
        };
      }
      savedId = inserted.id;
    }

    if (!savedId) {
      return { ok: false, error: "Product ID missing after save." };
    }

    // Snapshot existing rows before replacing so a failed insert can roll back cleanly.
    const { data: existingImages, error: fetchImagesError } = await supabase
      .from("product_images")
      .select("*")
      .eq("product_id", savedId);

    if (fetchImagesError) {
      console.error("Failed to read existing product images:", fetchImagesError);
      return {
        ok: false,
        error: "Product saved, but existing images could not be verified.",
      };
    }

    const previousImages = existingImages ?? [];
    const incomingIds = new Set(
      normalizedImages.map((img) => img.cloudinaryPublicId),
    );
    const removedPublicIds = previousImages
      .map((img) => img.cloudinary_public_id)
      .filter((pubId) => pubId && !incomingIds.has(pubId));

    const { error: deleteImagesError } = await supabase
      .from("product_images")
      .delete()
      .eq("product_id", savedId);

    if (deleteImagesError) {
      console.error("Failed to clear old product images:", deleteImagesError);
      return {
        ok: false,
        error: "Product saved, but images could not be updated.",
      };
    }

    if (normalizedImages.length > 0) {
      const { error: imageError } = await supabase.from("product_images").insert(
        normalizedImages.map((img) => ({
          product_id: savedId!,
          cloudinary_public_id: img.cloudinaryPublicId,
          secure_url: img.secureUrl,
          alt_text: img.altText,
          width: img.width ?? null,
          height: img.height ?? null,
          sort_order: img.sortOrder,
          is_primary: img.isPrimary,
        })),
      );

      if (imageError) {
        console.error("Failed to insert product images:", imageError);
        if (previousImages.length > 0) {
          await supabase.from("product_images").insert(
            previousImages.map((img) => ({
              product_id: img.product_id,
              cloudinary_public_id: img.cloudinary_public_id,
              secure_url: img.secure_url,
              alt_text: img.alt_text,
              width: img.width,
              height: img.height,
              sort_order: img.sort_order,
              is_primary: img.is_primary,
            })),
          );
        }
        return {
          ok: false,
          error: "Product saved, but product images could not be updated.",
        };
      }
    }

    if (removedPublicIds.length > 0 && isCloudinaryConfigured()) {
      await Promise.allSettled(
        removedPublicIds.map((pubId) => deleteProductImage(pubId)),
      );
    }

    await logAdminActivity({
      actorId: user.id,
      action: id ? "product.update" : "product.create",
      entityType: "product",
      entityId: savedId,
      metadata: {
        name: data.name,
        slug: data.slug,
        price: data.price,
        isPublished: data.isPublished,
      },
    });

    revalidateStorefront([CACHE_TAGS.catalogue, CACHE_TAGS.offers]);
    revalidatePath("/admin/products");
    revalidatePath(`/admin/products/${savedId}/edit`);
    revalidatePath("/admin");

    return { ok: true, id: savedId };
  } catch (error) {
    if (error instanceof Error && error.message === "Administrator authentication required.") {
      return { ok: false, error: error.message };
    }
    console.error("saveProductAction failed:", error);
    return {
      ok: false,
      error: "Failed to save product.",
    };
  }
}

export async function toggleProductFlagAction(
  id: string,
  field: "is_published" | "is_featured",
  value: boolean,
): Promise<ActionResult> {
  try {
    const { user } = await requireAdminOrThrow();
    const supabase = await createClient();
    const updatePayload =
      field === "is_published"
        ? { is_published: value }
        : { is_featured: value };
    const { error } = await supabase
      .from("products")
      .update(updatePayload)
      .eq("id", id);

    if (error) {
      console.error("toggleProductFlagAction failed:", error);
      return { ok: false, error: "Could not update product flag." };
    }

    await logAdminActivity({
      actorId: user.id,
      action: `product.${field}`,
      entityType: "product",
      entityId: id,
      metadata: { value },
    });

    revalidateStorefront([CACHE_TAGS.catalogue, CACHE_TAGS.offers]);
    revalidatePath("/admin/products");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    if (error instanceof Error && error.message === "Administrator authentication required.") {
      return { ok: false, error: error.message };
    }
    console.error("toggleProductFlagAction error:", error);
    return {
      ok: false,
      error: "Action failed.",
    };
  }
}

export async function deleteProductAction(id: string): Promise<ActionResult> {
  try {
    const { user } = await requireAdminOrThrow();
    const supabase = await createClient();

    const { data: images } = await supabase
      .from("product_images")
      .select("cloudinary_public_id")
      .eq("product_id", id);

    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) {
      console.error("deleteProductAction failed:", error);
      return { ok: false, error: "Could not delete product." };
    }

    if (images && images.length > 0 && isCloudinaryConfigured()) {
      await Promise.allSettled(
        images.map((img) => deleteProductImage(img.cloudinary_public_id)),
      );
    }

    await logAdminActivity({
      actorId: user.id,
      action: "product.delete",
      entityType: "product",
      entityId: id,
    });

    revalidateStorefront([CACHE_TAGS.catalogue, CACHE_TAGS.offers]);
    revalidatePath("/admin/products");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    if (error instanceof Error && error.message === "Administrator authentication required.") {
      return { ok: false, error: error.message };
    }
    console.error("deleteProductAction error:", error);
    return {
      ok: false,
      error: "Failed to delete product.",
    };
  }
}
