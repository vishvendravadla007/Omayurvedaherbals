"use server";

import { revalidatePath } from "next/cache";

import { logAdminActivity } from "@/lib/audit";
import { requireAdminOrThrow } from "@/lib/auth/admin";
import { CACHE_TAGS, revalidateStorefront } from "@/lib/cache";
import { createClient } from "@/lib/supabase/server";
import {
  homepageContentSchema,
  type HomepageContentValues,
} from "@/lib/validations/content";
import type { Json } from "@/types/database";

type ActionResult = {
  ok: boolean;
  error?: string;
};

export async function saveHomepageContentAction(
  rawInput: HomepageContentValues,
): Promise<ActionResult> {
  try {
    const { user } = await requireAdminOrThrow();
    const parsed = homepageContentSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Check homepage fields.",
      };
    }

    const data = parsed.data;
    const supabase = await createClient();

    // Keep featured flags synchronized if admin selected explicit featured IDs
    const { error } = await supabase.from("website_content").upsert(
      {
        key: "homepage",
        section: "home",
        label: "Homepage Configuration",
        content: data as unknown as Json,
        is_published: true,
        updated_by: user.id,
      },
      { onConflict: "key" },
    );

    if (error) {
      console.error("saveHomepageContentAction failed:", error);
      return { ok: false, error: "Could not save homepage content. Please try again." };
    }

    await logAdminActivity({
      actorId: user.id,
      action: "content.homepage_update",
      entityType: "website_content",
      entityId: "homepage",
    });

    revalidateStorefront([CACHE_TAGS.content]);
    revalidatePath("/admin/content");
    return { ok: true };
  } catch (error) {
    if (error instanceof Error && error.message === "Administrator authentication required.") {
      return { ok: false, error: error.message };
    }
    console.error("saveHomepageContentAction error:", error);
    return {
      ok: false,
      error: "Failed to save homepage copy.",
    };
  }
}
