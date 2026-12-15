import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import type { User } from "@supabase/supabase-js";

import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Tables } from "@/types/database";

export type AdminProfile = Pick<
  Tables<"profiles">,
  "id" | "email" | "full_name" | "avatar_url" | "role"
>;

export type AdminSession =
  | { status: "unconfigured" }
  | { status: "unauthenticated" }
  | { status: "forbidden" }
  | { status: "error" }
  | { status: "authenticated"; user: User; profile: AdminProfile };

/**
 * Server-side session lookup. Authorization is based on the profile role in
 * Postgres, never on client state or hidden navigation.
 */
export const getAdminSession = cache(async (): Promise<AdminSession> => {
  if (!isSupabaseConfigured()) {
    return { status: "unconfigured" };
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return { status: "unauthenticated" };
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("id, email, full_name, avatar_url, role")
      .eq("id", user.id)
      .maybeSingle();

    if (profileError) {
      return { status: "error" };
    }

    if (!profile || profile.role !== "admin") {
      return { status: "forbidden" };
    }

    return { status: "authenticated", user, profile };
  } catch {
    return { status: "error" };
  }
});

/**
 * Defense in depth for protected layouts, pages and Server Actions. The
 * middleware also blocks these routes before render.
 */
export async function requireAdmin() {
  const session = await getAdminSession();

  switch (session.status) {
    case "authenticated":
      return session;
    case "unconfigured":
      redirect("/admin/login?error=not-configured");
    case "forbidden":
      redirect("/admin/login?error=forbidden");
    case "error":
      redirect("/admin/login?error=session");
    case "unauthenticated":
      redirect("/admin/login");
  }
}

/**
 * Throws an authorization error instead of redirecting, for Server Actions
 * and API Route Handlers where a redirect would mask structured error responses.
 */
export async function requireAdminOrThrow() {
  const session = await getAdminSession();
  if (session.status !== "authenticated") {
    throw new Error("Administrator authentication required.");
  }
  return session;
}
