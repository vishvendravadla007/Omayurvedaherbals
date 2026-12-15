import { NextResponse, type NextRequest } from "next/server";

import { logAdminActivity } from "@/lib/audit";
import { getClientIp, isTrustedOrigin, rateLimit } from "@/lib/security";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { loginSchema } from "@/lib/validations/auth";

export async function POST(request: NextRequest) {
  if (!isTrustedOrigin(request)) {
    return NextResponse.json(
      { error: "Request origin is not permitted." },
      { status: 403 },
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Administrator sign-in is unavailable until Supabase credentials are configured.",
      },
      { status: 503 },
    );
  }

  const clientIp = getClientIp(request);
  const ipLimit = rateLimit(`admin-login-ip:${clientIp}`, {
    maxRequests: 15,
    windowMs: 15 * 60 * 1000,
  });

  if (!ipLimit.allowed) {
    return NextResponse.json(
      {
        error: `Too many sign-in attempts. Wait ${ipLimit.retryAfterSeconds} seconds and try again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(ipLimit.retryAfterSeconds) },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ?? "Check your email and password.",
      },
      { status: 400 },
    );
  }

  const normalizedEmail = parsed.data.email.toLowerCase();
  const emailLimit = rateLimit(`admin-login-email:${normalizedEmail}`, {
    maxRequests: 8,
    windowMs: 15 * 60 * 1000,
  });

  if (!emailLimit.allowed) {
    return NextResponse.json(
      {
        error: `Too many attempts for this account. Try again in ${emailLimit.retryAfterSeconds} seconds.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(emailLimit.retryAfterSeconds) },
      },
    );
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    console.warn("Admin sign-in rejected:", error?.code ?? error?.name ?? "unknown", error?.status ?? 0);

    const msg = (error?.message ?? "").toLowerCase();
    if (error?.code === "email_not_confirmed" || msg.includes("email not confirmed")) {
      return NextResponse.json(
        {
          error:
            "Your administrator email is not confirmed yet. Confirm the user in Supabase Authentication → Users and try again.",
        },
        { status: 403 },
      );
    }

    if (error?.name === "AuthRetryableFetchError" || error?.status === 0) {
      return NextResponse.json(
        {
          error:
            "Unable to reach Supabase Authentication from this server environment. Check network access or NEXT_PUBLIC_SUPABASE_URL.",
        },
        { status: 503 },
      );
    }

    return NextResponse.json(
      { error: "Email or password is incorrect." },
      { status: 401 },
    );
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, role, email")
    .eq("id", data.user.id)
    .maybeSingle();

  if (profileError || profile?.role !== "admin") {
    await supabase.auth.signOut();
    return NextResponse.json(
      { error: "This account does not have administrator access." },
      { status: 403 },
    );
  }

  await logAdminActivity({
    actorId: data.user.id,
    action: "admin.login",
    entityType: "auth",
    entityId: data.user.id,
    metadata: { email: profile.email ?? parsed.data.email },
  });

  return NextResponse.json({ ok: true });
}
