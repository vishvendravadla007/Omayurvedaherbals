"use server";

import { redirect } from "next/navigation";

import { logAdminActivity } from "@/lib/audit";
import { getAdminSession } from "@/lib/auth/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function signOutAction() {
  if (isSupabaseConfigured()) {
    try {
      const session = await getAdminSession();
      if (session.status === "authenticated") {
        await logAdminActivity({
          actorId: session.user.id,
          action: "admin.logout",
          entityType: "auth",
          entityId: session.user.id,
        });
      }
      const supabase = await createClient();
      await supabase.auth.signOut();
    } catch (error) {
      console.error("Supabase sign-out failed:", error);
    }
  }

  redirect("/admin/login");
}
