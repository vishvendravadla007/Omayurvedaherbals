"use client";

import {
  AlertCircle,
  CheckCircle2,
  Clipboard,
  ClipboardCheck,
  Mail,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { useCart } from "@/components/cart/CartProvider";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button, ButtonLink } from "@/components/ui/Button";
import { formatPrice, type CatalogueProduct } from "@/content/catalogue";
import {
  calculateCartTotals,
  priceCartItems,
  type CheckoutResponse,
} from "@/lib/checkout";
import { checkoutSchema } from "@/lib/validations/checkout";
import { getWhatsAppNumber } from "@/lib/whatsapp";

type FieldName = "name" | "email" | "phone" | "address";
type FieldErrors = Partial<Record<FieldName, string>>;

const inputClass =
  "mt-1.5 h-11 w-full rounded-md border border-forest/20 bg-cream px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none aria-[invalid=true]:border-destructive";

function formatOrderDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function OrderConfirmation({
  result,
  whatsappNumber,
  fallbackEmail,
}: {
  result: CheckoutResponse;
  whatsappNumber?: string;
  fallbackEmail: string;
}) {
  const [copied, setCopied] = useState(false);
  const { order, email } = result;
  const finalTotalLabel = formatPrice(order.totals.finalTotal);
  const summaryText = email.text ?? "";
  const inboxEmail = email.bcc ?? fallbackEmail;

  const mailtoHref = `mailto:${encodeURIComponent(
    inboxEmail,
  )}?subject=${encodeURIComponent(email.subject)}&body=${encodeURIComponent(
    summaryText,
  )}`;
  const whatsappHref = `https://wa.me/${getWhatsAppNumber(
    whatsappNumber,
  )}?text=${encodeURIComponent(summaryText)}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      toast.success("Order summary copied");
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Could not copy automatically. Select the summary text below.");
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div
        role="status"
        className="rounded-lg border border-forest/15 bg-white p-6 sm:p-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3.5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
              <CheckCircle2 className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                Order request received
              </p>
              <h2 className="mt-1 font-display text-2xl text-forest-deep sm:text-3xl">
                Final checkout total:{" "}
                <span className="font-sans font-semibold tracking-tight tabular-nums text-forest">
                  {finalTotalLabel}
                </span>
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Reference <strong className="font-medium text-ink">{order.id}</strong>{" "}
                · {formatOrderDate(order.placedAt)} IST
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-md border border-forest/12 bg-cream-deep/50 p-4">
          {email.status === "sent" ? (
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 size-5 shrink-0 text-forest" aria-hidden="true" />
              <div className="text-sm leading-relaxed text-ink">
                <p className="font-medium text-forest-deep">
                  Order summary emailed to {email.to}
                </p>
                {email.bcc ? (
                  <p className="mt-0.5 text-xs text-ink-muted">
                    A copy was sent to {email.bcc}.
                  </p>
                ) : null}
                <p className="mt-0.5 text-xs text-ink-muted">
                  If it does not arrive within a few minutes, check your spam or
                  promotions folder.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 size-5 shrink-0 text-gold-dark"
                aria-hidden="true"
              />
              <div className="text-sm leading-relaxed text-ink">
                <p className="font-medium text-forest-deep">
                  {email.status === "not_configured"
                    ? "Automatic email delivery is not configured on this server yet."
                    : "Your total was calculated, but the email could not be delivered."}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {email.status === "failed" && email.error
                    ? `${email.error} Send the summary below directly to ${inboxEmail} to confirm your order.`
                    : `No email was sent because RESEND_API_KEY is missing. Use the buttons below to send this summary to ${inboxEmail} or to our team on WhatsApp.`}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-forest">
            Order summary ({order.totals.itemCount}{" "}
            {order.totals.itemCount === 1 ? "item" : "items"})
          </h3>
          <ul className="mt-3 divide-y divide-forest/10 border-y border-forest/10">
            {order.lines.map((line) => (
              <li
                key={line.slug}
                className="flex items-start justify-between gap-4 py-3"
              >
                <div className="min-w-0">
                  <p className="font-display text-base font-medium leading-snug text-forest-deep">
                    {line.name}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {line.pack} · {line.quantity} ×{" "}
                    <span className="font-sans tabular-nums">
                      {formatPrice(line.unitPrice)}
                    </span>
                  </p>
                </div>
                <span className="font-sans text-sm font-semibold tabular-nums text-forest-deep">
                  {formatPrice(line.lineTotal)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-3 space-y-1.5 text-sm">
            {order.totals.discountTotal > 0 ? (
              <>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-ink-muted">Regular subtotal</dt>
                  <dd className="font-sans tabular-nums text-ink">
                    {formatPrice(order.totals.regularTotal)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 text-forest">
                  <dt>Discount savings</dt>
                  <dd className="font-sans font-medium tabular-nums">
                    −{formatPrice(order.totals.discountTotal)}
                  </dd>
                </div>
              </>
            ) : null}
            <div className="flex items-baseline justify-between gap-4 border-t border-forest/15 pt-2.5">
              <dt className="font-medium text-forest-deep">Final total</dt>
              <dd className="font-sans text-xl font-semibold tabular-nums text-forest">
                {finalTotalLabel}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 space-y-3 border-t border-forest/10 pt-5">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            {email.status !== "sent" && summaryText ? (
              <>
                <ButtonLink
                  href={mailtoHref}
                  external={false}
                  variant="forest"
                  size="md"
                  icon={<Mail className="size-4" aria-hidden="true" />}
                >
                  Email order summary
                </ButtonLink>
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  icon={
                    copied ? (
                      <ClipboardCheck className="size-4" aria-hidden="true" />
                    ) : (
                      <Clipboard className="size-4" aria-hidden="true" />
                    )
                  }
                  onClick={handleCopy}
                >
                  {copied ? "Copied" : "Copy summary"}
                </Button>
              </>
            ) : null}
            {summaryText ? (
              <ButtonLink
                href={whatsappHref}
                external
                variant="whatsapp"
                size="md"
                icon={<WhatsAppIcon className="size-4" />}
              >
                Send summary on WhatsApp
              </ButtonLink>
            ) : null}
          </div>

          <p className="text-xs leading-relaxed text-ink-muted">
            No online payment has been collected. Our team will confirm batch
            availability, shipping and payment details with you directly.
          </p>
        </div>

        {email.status !== "sent" && summaryText ? (
          <details className="mt-5 rounded-md border border-forest/12 bg-cream-deep/40 p-4">
            <summary className="cursor-pointer text-xs font-semibold uppercase tracking-wider text-forest">
              View full order summary text
            </summary>
            <pre className="mt-3 max-h-72 overflow-auto whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-ink">
              {summaryText}
            </pre>
          </details>
        ) : null}
      </div>

      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink href="/products" variant="forest" size="md" showArrow>
          Continue Shopping
        </ButtonLink>
        <ButtonLink href="/" variant="outline" size="md">
          Back to Home
        </ButtonLink>
      </div>
    </div>
  );
}

export function CheckoutForm({
  products,
  defaultEmail = "",
  summaryInbox,
  whatsappNumber,
}: {
  products: CatalogueProduct[];
  defaultEmail?: string;
  summaryInbox: string;
  whatsappNumber?: string;
}) {
  const { items, hydrated, clearCart } = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState(defaultEmail);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [company, setCompany] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<CheckoutResponse | null>(null);

  const { lines, unavailableSlugs } = priceCartItems(products, items);
  const totals = calculateCartTotals(lines);

  if (result) {
    return (
      <OrderConfirmation
        result={result}
        whatsappNumber={whatsappNumber}
        fallbackEmail={summaryInbox}
      />
    );
  }

  if (!hydrated) {
    return (
      <div className="rounded-lg border border-forest/12 bg-white p-8 text-sm text-ink-muted">
        Loading your cart…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-lg border border-forest/12 bg-white px-6 py-12 text-center">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-sage-light text-forest">
          <ShoppingBag className="size-5" aria-hidden="true" />
        </span>
        <h2 className="mt-4 font-display text-2xl text-forest-deep">
          Your cart is empty
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
          Add at least one product to your cart before proceeding to checkout.
        </p>
        <div className="mt-6 flex justify-center">
          <ButtonLink href="/products" variant="forest" size="md" showArrow>
            Browse Products
          </ButtonLink>
        </div>
      </div>
    );
  }

  const blocked = unavailableSlugs.length > 0 || lines.length === 0;

  function clearFieldError(field: FieldName) {
    setFormError(null);
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const parsed = checkoutSchema.safeParse({
      name,
      email,
      phone,
      address,
      company,
      items: items.map((item) => ({
        slug: item.slug,
        quantity: item.quantity,
      })),
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          (key === "name" ||
            key === "email" ||
            key === "phone" ||
            key === "address") &&
          !nextErrors[key]
        ) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setFormError(
        parsed.error.issues[0]?.message ?? "Please check your checkout details.",
      );
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const payload = (await response.json().catch(() => null)) as
        | CheckoutResponse
        | { error?: string }
        | null;

      if (!response.ok || !payload || !("ok" in payload) || !payload.ok) {
        setFormError(
          (payload && "error" in payload && payload.error) ||
            "We could not submit your order request. Please try again or order on WhatsApp.",
        );
        return;
      }

      setResult(payload);
      clearCart();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setFormError(
        "Network error while submitting your order. Please check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start"
    >
      <div className="space-y-5">
        {formError ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{formError}</span>
          </div>
        ) : null}

        {blocked ? (
          <div
            role="alert"
            className="rounded-lg border border-gold/50 bg-cream p-4 text-sm text-ink"
          >
            <p className="font-medium text-forest-deep">
              Some items in your cart are no longer available
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
              Update your cart before submitting your order request.
            </p>
            <Link
              href="/cart"
              className="mt-2 inline-block text-xs font-semibold text-forest underline decoration-gold underline-offset-4 hover:text-forest-deep"
            >
              Review cart
            </Link>
          </div>
        ) : null}

        <div className="rounded-lg border border-forest/12 bg-white p-5 sm:p-7">
          <h2 className="font-display text-2xl text-forest-deep">
            Contact &amp; Delivery Details
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Used only to prepare and confirm your order. No online payment is
            collected at checkout.
          </p>

          {/* Honeypot field for bots; hidden from customers and assistive tech. */}
          <div className="hidden" aria-hidden="true">
            <label>
              Company
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
              />
            </label>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-forest">
                Full Name <span aria-hidden="true">*</span>
              </span>
              <input
                type="text"
                name="name"
                required
                autoComplete="name"
                value={name}
                aria-invalid={fieldErrors.name ? true : undefined}
                aria-describedby={fieldErrors.name ? "checkout-name-error" : undefined}
                onChange={(event) => {
                  setName(event.target.value);
                  clearFieldError("name");
                }}
                className={inputClass}
                placeholder="Full name"
              />
              {fieldErrors.name ? (
                <span
                  id="checkout-name-error"
                  className="mt-1 block text-xs text-destructive"
                >
                  {fieldErrors.name}
                </span>
              ) : null}
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-forest">
                Email <span aria-hidden="true">*</span>
              </span>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                value={email}
                aria-invalid={fieldErrors.email ? true : undefined}
                aria-describedby={
                  fieldErrors.email ? "checkout-email-error" : undefined
                }
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearFieldError("email");
                }}
                className={inputClass}
                placeholder="you@example.com"
              />
              {fieldErrors.email ? (
                <span
                  id="checkout-email-error"
                  className="mt-1 block text-xs text-destructive"
                >
                  {fieldErrors.email}
                </span>
              ) : (
                <span className="mt-1 block text-xs text-ink-muted">
                  Your order summary is sent to this address.
                </span>
              )}
            </label>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-forest">
                Phone Number <span aria-hidden="true">*</span>
              </span>
              <input
                type="tel"
                name="phone"
                required
                autoComplete="tel"
                value={phone}
                aria-invalid={fieldErrors.phone ? true : undefined}
                aria-describedby={
                  fieldErrors.phone ? "checkout-phone-error" : undefined
                }
                onChange={(event) => {
                  setPhone(event.target.value);
                  clearFieldError("phone");
                }}
                className={inputClass}
                placeholder="+91 98488 78029"
              />
              {fieldErrors.phone ? (
                <span
                  id="checkout-phone-error"
                  className="mt-1 block text-xs text-destructive"
                >
                  {fieldErrors.phone}
                </span>
              ) : null}
            </label>
          </div>

          <label className="mt-4 block">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              Delivery Address <span aria-hidden="true">*</span>
            </span>
            <textarea
              name="address"
              required
              rows={4}
              autoComplete="street-address"
              value={address}
              aria-invalid={fieldErrors.address ? true : undefined}
              aria-describedby={
                fieldErrors.address ? "checkout-address-error" : undefined
              }
              onChange={(event) => {
                setAddress(event.target.value);
                clearFieldError("address");
              }}
              className="mt-1.5 w-full resize-y rounded-md border border-forest/20 bg-cream px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none aria-[invalid=true]:border-destructive"
              placeholder="House / street, area, city, state, PIN code"
            />
            {fieldErrors.address ? (
              <span
                id="checkout-address-error"
                className="mt-1 block text-xs text-destructive"
              >
                {fieldErrors.address}
              </span>
            ) : null}
          </label>
        </div>

        <div className="rounded-lg border border-forest/12 bg-cream-deep/50 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 size-5 shrink-0 text-forest"
              aria-hidden="true"
            />
            <p className="text-xs leading-relaxed text-ink-muted">
              Final prices are recalculated on the server from the live
              catalogue when you submit, so promotional prices and quantities
              are always confirmed. Shipping and payment are arranged directly
              with our team afterwards.
            </p>
          </div>
        </div>
      </div>

      <aside
        aria-labelledby="checkout-summary-heading"
        className="rounded-lg border border-forest/12 bg-white p-6 sm:p-7 lg:sticky lg:top-28"
      >
        <h2
          id="checkout-summary-heading"
          className="font-display text-2xl text-forest-deep"
        >
          Order Summary
        </h2>

        <ul className="mt-4 divide-y divide-forest/10 border-y border-forest/10">
          {lines.map((line) => (
            <li key={line.slug} className="flex gap-3.5 py-4">
              <Link
                href={`/products/${line.slug}`}
                className="relative h-16 w-14 shrink-0 overflow-hidden rounded-md border border-forest/10 bg-sage-light"
              >
                <Image
                  src={line.imageSrc}
                  alt={line.imageAlt}
                  fill
                  sizes="56px"
                  className="object-contain p-1.5"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-medium leading-snug text-forest-deep">
                  {line.name}
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {line.pack} · Qty {line.quantity}
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  <span className="font-sans tabular-nums">
                    {formatPrice(line.unitPrice)}
                  </span>{" "}
                  each
                </p>
              </div>
              <span className="font-sans text-sm font-semibold tabular-nums text-forest-deep">
                {formatPrice(line.lineTotal)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="mt-4 space-y-2.5 text-sm">
          {totals.discountTotal > 0 ? (
            <>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink-muted">
                  Subtotal ({totals.itemCount}{" "}
                  {totals.itemCount === 1 ? "item" : "items"})
                </dt>
                <dd className="font-sans tabular-nums text-ink">
                  {formatPrice(totals.regularTotal)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 text-forest">
                <dt>Savings</dt>
                <dd className="font-sans font-medium tabular-nums">
                  −{formatPrice(totals.discountTotal)}
                </dd>
              </div>
            </>
          ) : null}
          <div className="flex items-baseline justify-between gap-4 border-t border-forest/10 pt-3.5">
            <dt className="font-medium text-forest-deep">
              Final total
              {totals.discountTotal === 0 ? (
                <span className="block text-xs font-normal text-ink-muted">
                  {totals.itemCount}{" "}
                  {totals.itemCount === 1 ? "item" : "items"}
                </span>
              ) : null}
            </dt>
            <dd className="font-sans text-2xl font-semibold tracking-tight tabular-nums text-forest">
              {formatPrice(totals.finalTotal)}
            </dd>
          </div>
        </dl>

        <div className="mt-5">
          <Button
            type="submit"
            variant="forest"
            size="lg"
            className="w-full"
            disabled={submitting || blocked}
            icon={<Mail className="size-4" aria-hidden="true" />}
          >
            {submitting
              ? "Submitting order…"
              : `Submit Order Request · ${formatPrice(totals.finalTotal)}`}
          </Button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-ink-muted">
          No payment is taken online. Submitting calculates your final total and
          emails an order summary; our team then confirms stock, shipping and
          payment with you.
        </p>

        <div className="mt-5 border-t border-forest/10 pt-4">
          <Link
            href="/cart"
            className="text-xs font-semibold text-forest underline decoration-gold underline-offset-4 hover:text-forest-deep"
          >
            Edit cart
          </Link>
        </div>
      </aside>
    </form>
  );
}
