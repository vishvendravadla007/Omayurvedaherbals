import { NextResponse, type NextRequest } from "next/server";

import {
  getConfiguredAdminOrigin,
  getPublicSiteOrigin,
  isAdminHostRequest,
} from "@/lib/domains";
import { getClientIp, isTrustedOrigin, rateLimit } from "@/lib/security";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { forgotPasswordSchema } from "@/lib/validations/auth";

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
          "Password recovery is unavailable until Supabase credentials are configured.",
      },
      { status: 503 },
    );
  }

  const clientIp = getClientIp(request);
  const ipLimit = rateLimit(`admin-forgot-ip:${clientIp}`, {
    maxRequests: 5,
    windowMs: 15 * 60 * 1000,
  });

  if (!ipLimit.allowed) {
    return NextResponse.json(
      {
        error: `Please wait ${ipLimit.retryAfterSeconds} seconds before requesting another reset link.`,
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

  const parsed = forgotPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Enter a valid email." },
      { status: 400 },
    );
  }

  const supabase = await createClient();
  const hostHeader =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const adminOrigin = getConfiguredAdminOrigin();
  const trustedBaseOrigin =
    isAdminHostRequest(hostHeader) && adminOrigin
      ? adminOrigin
      : getPublicSiteOrigin();
  const redirectTo = `${trustedBaseOrigin}/auth/callback?next=/admin/reset-password`;

  // Do not disclose whether the email belongs to an existing account.
  await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo,
  });

  return NextResponse.json({
    ok: true,
    message:
      "If an administrator account exists for that email, a recovery link has been sent.",
  });
}
