"use server";

import { revalidatePath } from "next/cache";

import { logAdminActivity } from "@/lib/audit";
import { requireAdminOrThrow } from "@/lib/auth/admin";
import { CACHE_TAGS, revalidateStorefront } from "@/lib/cache";
import { createClient } from "@/lib/supabase/server";
import {
  businessSettingsSchema,
  type BusinessSettingsValues,
} from "@/lib/validations/settings";
import type { Json } from "@/types/database";

type ActionResult = {
  ok: boolean;
  error?: string;
};

export async function saveBusinessSettingsAction(
  rawInput: BusinessSettingsValues,
): Promise<ActionResult> {
  try {
    const { user } = await requireAdminOrThrow();
    const parsed = businessSettingsSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        error:
          parsed.error.issues[0]?.message ?? "Check your business settings.",
      };
    }

    const data = parsed.data;
    const supabase = await createClient();

    const { error } = await supabase.from("business_settings").upsert(
      {
        id: "default",
        business_name: data.businessName,
        logo_url: data.logoUrl,
        logo_public_id: data.logoPublicId || null,
        phone: data.phone,
        email: data.email,
        address: data.address,
        whatsapp_number: data.whatsappNumber,
        website_url: data.websiteUrl,
        social_links: data.socialLinks as unknown as Json,
        updated_by: user.id,
      },
      { onConflict: "id" },
    );

    if (error) {
      console.error("saveBusinessSettingsAction failed:", error);
      return {
        ok: false,
        error: "Could not update business settings. Please try again.",
      };
    }

    await logAdminActivity({
      actorId: user.id,
      action: "settings.business_update",
      entityType: "business_settings",
      entityId: "default",
      metadata: {
        businessName: data.businessName,
        whatsappNumber: data.whatsappNumber,
      },
    });

    revalidateStorefront([CACHE_TAGS.settings]);
    revalidatePath("/admin/settings");
    return { ok: true };
  } catch (error) {
    if (error instanceof Error && error.message === "Administrator authentication required.") {
      return { ok: false, error: error.message };
    }
    console.error("saveBusinessSettingsAction error:", error);
    return {
      ok: false,
      error: "Failed to save business settings.",
    };
  }
}
