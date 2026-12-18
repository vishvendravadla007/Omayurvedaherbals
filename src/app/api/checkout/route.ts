import { NextResponse, type NextRequest } from "next/server";

import {
  calculateCartTotals,
  priceCartItems,
  type CheckoutResponse,
} from "@/lib/checkout";
import { buildCheckoutEmail } from "@/lib/checkout-email";
import {
  getStorefrontBusinessSettings,
  getStorefrontCatalogue,
} from "@/lib/data/storefront";
import { sendCheckoutSummaryEmail } from "@/lib/email";
import { getClientIp, isTrustedOrigin, rateLimit } from "@/lib/security";
import { checkoutSchema } from "@/lib/validations/checkout";

function makeOrderId(placedAt: string): string {
  const datePart = placedAt.slice(0, 10).replace(/-/g, "");
  const randomPart = crypto.randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase();
  return `OM-${datePart}-${randomPart}`;
}

export async function POST(request: NextRequest) {
  if (!isTrustedOrigin(request)) {
    return NextResponse.json(
      { error: "Request origin is not permitted." },
      { status: 403 },
    );
  }

  const clientIp = getClientIp(request);
  const limit = rateLimit(`checkout:${clientIp}`, {
    maxRequests: 12,
    windowMs: 15 * 60 * 1000,
  });

  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many checkout attempts. Please wait ${limit.retryAfterSeconds} seconds or order on WhatsApp.`,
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

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ?? "Please check the checkout details.",
      },
      { status: 400 },
    );
  }

  const [catalogue, settings] = await Promise.all([
    getStorefrontCatalogue(),
    getStorefrontBusinessSettings(),
  ]);

  const { lines, unavailableSlugs } = priceCartItems(
    catalogue.products,
    parsed.data.items,
  );

  if (unavailableSlugs.length > 0) {
    const firstUnavailable = catalogue.products.find(
      (product) => product.slug === unavailableSlugs[0],
    );
    return NextResponse.json(
      {
        error: firstUnavailable
          ? `${firstUnavailable.name} is currently unavailable. Please remove it from your cart and try again.`
          : "One of the products in your cart is no longer available. Please review your cart.",
      },
      { status: 400 },
    );
  }

  if (lines.length === 0) {
    return NextResponse.json(
      { error: "Your cart is empty. Add a product before checking out." },
      { status: 400 },
    );
  }

  const totals = calculateCartTotals(lines);
  const placedAt = new Date().toISOString();
  const orderId = makeOrderId(placedAt);

  const emailContent = buildCheckoutEmail({
    orderId,
    placedAt,
    customer: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      address: parsed.data.address,
    },
    lines,
    business: {
      name: settings.businessName,
      email: settings.email,
      phoneDisplay: settings.phoneDisplay,
      whatsappNumber: settings.whatsappNumber,
      websiteUrl: settings.websiteUrl,
    },
  });

  const notifyEmail = (
    process.env.CHECKOUT_NOTIFICATION_EMAIL ??
    process.env.CONTACT_FORM_TO_EMAIL ??
    ""
  ).trim();
  const bcc =
    notifyEmail &&
    notifyEmail.toLowerCase() !== parsed.data.email.toLowerCase()
      ? notifyEmail
      : null;

  const sendResult = await sendCheckoutSummaryEmail({
    to: parsed.data.email,
    bcc: bcc ?? undefined,
    subject: emailContent.subject,
    html: emailContent.html,
    text: emailContent.text,
    replyTo: settings.email,
  });

  if (sendResult.status === "failed") {
    console.error("Checkout summary email failed:", sendResult.error);
  }

  const response: CheckoutResponse = {
    ok: true,
    order: {
      id: orderId,
      placedAt,
      customer: {
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        address: parsed.data.address,
      },
      lines,
      totals,
    },
    email: {
      status: sendResult.status,
      to: parsed.data.email,
      bcc,
      subject: emailContent.subject,
      ...(sendResult.status === "failed" ? { error: sendResult.error } : {}),
      ...(sendResult.status !== "sent" ? { text: emailContent.text } : {}),
    },
  };

  return NextResponse.json(response, { status: 201 });
}
