"use server";

import { revalidatePath } from "next/cache";

import { logAdminActivity } from "@/lib/audit";
import { requireAdminOrThrow } from "@/lib/auth/admin";
import { createClient } from "@/lib/supabase/server";
import {
  enquiryUpdateSchema,
  type EnquiryUpdateValues,
} from "@/lib/validations/enquiry";

type ActionResult = {
  ok: boolean;
  error?: string;
};

export async function updateEnquiryAction(
  id: string,
  rawInput: EnquiryUpdateValues,
): Promise<ActionResult> {
  try {
    const { user } = await requireAdminOrThrow();
    const parsed = enquiryUpdateSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid enquiry update.",
      };
    }

    const supabase = await createClient();
    const { error } = await supabase
      .from("enquiries")
      .update({
        status: parsed.data.status,
        admin_notes: parsed.data.adminNotes || null,
      })
      .eq("id", id);

    if (error) {
      console.error("updateEnquiryAction failed:", error);
      return {
        ok: false,
        error: "Could not update enquiry. Please try again.",
      };
    }

    await logAdminActivity({
      actorId: user.id,
      action: "enquiry.update",
      entityType: "enquiry",
      entityId: id,
      metadata: { status: parsed.data.status },
    });

    revalidatePath("/admin/enquiries");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    if (error instanceof Error && error.message === "Administrator authentication required.") {
      return { ok: false, error: error.message };
    }
    console.error("updateEnquiryAction error:", error);
    return {
      ok: false,
      error: "Failed to update enquiry.",
    };
  }
}
