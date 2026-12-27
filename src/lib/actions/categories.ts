"use server";

import { revalidatePath } from "next/cache";

import { logAdminActivity } from "@/lib/audit";
import { requireAdminOrThrow } from "@/lib/auth/admin";
import { CACHE_TAGS, revalidateStorefront } from "@/lib/cache";
import { createClient } from "@/lib/supabase/server";
import { categorySchema, type CategoryValues } from "@/lib/validations/category";

type ActionResult = {
  ok: boolean;
  error?: string;
};

export async function saveCategoryAction(
  id: string | null,
  rawInput: CategoryValues,
): Promise<ActionResult> {
  try {
    const { user } = await requireAdminOrThrow();
    const parsed = categorySchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Check the category fields.",
      };
    }

    const supabase = await createClient();
    const payload = {
      name: parsed.data.name,
      slug: parsed.data.slug,
      description: parsed.data.description || null,
      image_url: parsed.data.imageUrl?.trim() || null,
      sort_order: parsed.data.sortOrder,
      is_published: parsed.data.isPublished,
    };

    if (id) {
      const { error } = await supabase
        .from("categories")
        .update(payload)
        .eq("id", id);

      if (error) {
        return {
          ok: false,
          error:
            error.code === "23505"
              ? "Another category already uses this slug."
              : "Failed to update category.",
        };
      }

      await logAdminActivity({
        actorId: user.id,
        action: "category.update",
        entityType: "category",
        entityId: id,
        metadata: { name: payload.name, slug: payload.slug },
      });
    } else {
      const { data: inserted, error } = await supabase
        .from("categories")
        .insert(payload)
        .select("id")
        .single();

      if (error) {
        return {
          ok: false,
          error:
            error.code === "23505"
              ? "A category with this slug already exists."
              : "Failed to create category.",
        };
      }

      await logAdminActivity({
        actorId: user.id,
        action: "category.create",
        entityType: "category",
        entityId: inserted.id,
        metadata: { name: payload.name, slug: payload.slug },
      });
    }

    revalidateStorefront([CACHE_TAGS.catalogue]);
    revalidatePath("/admin/categories");
    revalidatePath("/admin/products");
    revalidatePath("/admin");

    return { ok: true };
  } catch (error) {
    if (error instanceof Error && error.message === "Administrator authentication required.") {
      return { ok: false, error: error.message };
    }
    console.error("saveCategoryAction error:", error);
    return {
      ok: false,
      error: "Unable to save category.",
    };
  }
}

export async function toggleCategoryPublishedAction(
  id: string,
  isPublished: boolean,
): Promise<ActionResult> {
  try {
    const { user } = await requireAdminOrThrow();
    const supabase = await createClient();
    const { error } = await supabase
      .from("categories")
      .update({ is_published: isPublished })
      .eq("id", id);

    if (error) {
      console.error("toggleCategoryPublishedAction failed:", error);
      return { ok: false, error: "Failed to update visibility." };
    }

    await logAdminActivity({
      actorId: user.id,
      action: isPublished ? "category.publish" : "category.unpublish",
      entityType: "category",
      entityId: id,
    });

    revalidateStorefront([CACHE_TAGS.catalogue]);
    revalidatePath("/admin/categories");
    return { ok: true };
  } catch (error) {
    if (error instanceof Error && error.message === "Administrator authentication required.") {
      return { ok: false, error: error.message };
    }
    console.error("toggleCategoryPublishedAction error:", error);
    return {
      ok: false,
      error: "Action failed.",
    };
  }
}

export async function deleteCategoryAction(id: string): Promise<ActionResult> {
  try {
    const { user } = await requireAdminOrThrow();
    const supabase = await createClient();
    const { error } = await supabase.from("categories").delete().eq("id", id);

    if (error) {
      console.error("deleteCategoryAction failed:", error);
      return { ok: false, error: "Failed to delete category." };
    }

    await logAdminActivity({
      actorId: user.id,
      action: "category.delete",
      entityType: "category",
      entityId: id,
    });

    revalidateStorefront([CACHE_TAGS.catalogue]);
    revalidatePath("/admin/categories");
    revalidatePath("/admin/products");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    if (error instanceof Error && error.message === "Administrator authentication required.") {
      return { ok: false, error: error.message };
    }
    console.error("deleteCategoryAction error:", error);
    return {
      ok: false,
      error: "Unable to delete category.",
    };
  }
}
