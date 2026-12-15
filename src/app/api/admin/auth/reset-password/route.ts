import { NextResponse, type NextRequest } from "next/server";

import { logAdminActivity } from "@/lib/audit";
import { getAdminSession } from "@/lib/auth/admin";
import { isTrustedOrigin } from "@/lib/security";
import { createClient } from "@/lib/supabase/server";
import { resetPasswordSchema } from "@/lib/validations/auth";

export async function POST(request: NextRequest) {
  if (!isTrustedOrigin(request)) {
    return NextResponse.json(
      { error: "Request origin is not permitted." },
      { status: 403 },
    );
  }

  const session = await getAdminSession();
  if (session.status !== "authenticated") {
    return NextResponse.json(
      { error: "Your password recovery session has expired. Request a new link." },
      { status: 401 },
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

  const parsed = resetPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Check your new password." },
      { status: 400 },
    );
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    password: parsed.data.password,
  });

  if (error) {
    return NextResponse.json(
      { error: "Unable to update password. Please request a fresh reset link." },
      { status: 400 },
    );
  }

  await logAdminActivity({
    actorId: session.user.id,
    action: "admin.password_reset",
    entityType: "auth",
    entityId: session.user.id,
  });

  return NextResponse.json({ ok: true });
}
