import { NextResponse, type NextRequest } from "next/server";

import { getClientIp, isTrustedOrigin, rateLimit } from "@/lib/security";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicAnonClient } from "@/lib/supabase/public";
import { enquirySchema } from "@/lib/validations/enquiry";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(request: NextRequest) {
  if (!isTrustedOrigin(request)) {
    return NextResponse.json(
      { error: "Request origin is not permitted." },
      { status: 403 },
    );
  }

  const clientIp = getClientIp(request);
  const limit = rateLimit(`public-enquiry:${clientIp}`, {
    maxRequests: 10,
    windowMs: 15 * 60 * 1000,
  });

  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many enquiries submitted. Please wait ${limit.retryAfterSeconds} seconds or contact us via phone.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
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

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Check the form fields." },
      { status: 400 },
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: true, persisted: false });
  }

  const supabase = createPublicAnonClient();
  if (!supabase) {
    return NextResponse.json({ ok: true, persisted: false });
  }

  let resolvedProductId: string | null = null;
  if (parsed.data.productId && UUID_PATTERN.test(parsed.data.productId)) {
    const { data: prod } = await supabase
      .from("products")
      .select("id")
      .eq("id", parsed.data.productId)
      .eq("is_published", true)
      .maybeSingle();
    resolvedProductId = prod?.id ?? null;
  }

  const { error } = await supabase.from("enquiries").insert({
    name: parsed.data.name,
    email: parsed.data.email || null,
    phone: parsed.data.phone || null,
    product_id: resolvedProductId,
    message: parsed.data.message,
    source: parsed.data.source,
    status: "new",
    admin_notes: null,
  });

  if (error) {
    console.error("Failed to save customer enquiry:", error);
    return NextResponse.json(
      { error: "Unable to save your enquiry right now. Please call or email us directly." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, persisted: true }, { status: 201 });
}
