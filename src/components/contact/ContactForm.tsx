"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import {
  catalogueContent,
  formatPrice,
  type CatalogueProduct,
} from "@/content/catalogue";
import { sanitizePhoneInput } from "@/lib/validations/customer";
import { enquirySchema } from "@/lib/validations/enquiry";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type EnquiryFieldName = "name" | "phone" | "email" | "message";
type EnquiryFieldErrors = Partial<Record<EnquiryFieldName, string>>;

const topics = [
  "Order a product",
  "Price & availability",
  "Label or pack details",
  "General enquiry",
] as const;

export function ContactForm({
  products = catalogueContent.products,
  phoneDisplay = "+91 98488 78029",
  emailDisplay = "omayurvedah@gmail.com",
}: {
  products?: CatalogueProduct[];
  phoneDisplay?: string;
  emailDisplay?: string;
} = {}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(topics[0]);
  const [productSlug, setProductSlug] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [fieldErrors, setFieldErrors] = useState<EnquiryFieldErrors>({});
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedState, setSubmittedState] = useState<
    "saved" | "not_persisted" | null
  >(null);

  const availableProducts = products.filter(
    (p) => p.availability !== "out_of_stock",
  );
  const selectedProduct = availableProducts.find(
    (product) => product.slug === productSlug,
  );

  function clearFieldError(field: EnquiryFieldName) {
    setValidationError(null);
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError(null);
    setFieldErrors({});
    setSubmittedState(null);

    const rawMessage = message.trim();
    const candidateMessage = selectedProduct
      ? `[${topic} — ${selectedProduct.name}] ${rawMessage}`
      : `[${topic}] ${rawMessage}`;

    const parsed = enquirySchema.safeParse({
      name,
      email,
      phone,
      productId:
        selectedProduct && UUID_PATTERN.test(selectedProduct.id)
          ? selectedProduct.id
          : "",
      message: candidateMessage,
      source: "contact_form",
      company,
    });

    if (!parsed.success) {
      const nextErrors: EnquiryFieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          (key === "name" ||
            key === "phone" ||
            key === "email" ||
            key === "message") &&
          !nextErrors[key]
        ) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setValidationError(
        parsed.error.issues[0]?.message ?? "Please check the form fields.",
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        persisted?: boolean;
      };

      if (!response.ok) {
        setValidationError(
          payload.error ??
            `Unable to submit enquiry. Please call ${phoneDisplay} or email ${emailDisplay}.`,
        );
        return;
      }

      if (payload.persisted === false) {
        setSubmittedState("not_persisted");
      } else {
        setSubmittedState("saved");
        setName("");
        setPhone("");
        setEmail("");
        setProductSlug("");
        setMessage("");
        setCompany("");
        setFieldErrors({});
      }
    } catch {
      setValidationError("Network error while sending enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {validationError ? (
        <div
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          {validationError}
        </div>
      ) : null}

      {submittedState ? (
        <div
          role="status"
          className="rounded-md border border-forest/20 bg-cream px-4 py-3 text-sm text-forest-deep"
        >
          <p className="font-medium">
            {submittedState === "saved"
              ? "Thank you — your enquiry has been saved. Our team will get back to you soon."
              : `Online enquiry storage is temporarily unavailable. Please call ${phoneDisplay} or email ${emailDisplay}.`}
          </p>
        </div>
      ) : null}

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

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-forest">
            Your Name <span aria-hidden="true">*</span>
          </span>
          <input
            type="text"
            name="name"
            required
            autoComplete="name"
            value={name}
            aria-invalid={fieldErrors.name ? true : undefined}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            onChange={(event) => {
              setName(event.target.value);
              clearFieldError("name");
            }}
            className="mt-1.5 h-11 w-full rounded-md border border-forest/20 bg-cream px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none aria-[invalid=true]:border-destructive"
            placeholder="Full name"
          />
          {fieldErrors.name ? (
            <span
              id="contact-name-error"
              className="mt-1 block text-xs text-destructive"
            >
              {fieldErrors.name}
            </span>
          ) : null}
        </label>

        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-forest">
            Phone Number
          </span>
          <input
            type="tel"
            name="phone"
            inputMode="tel"
            maxLength={16}
            autoComplete="tel"
            value={phone}
            aria-invalid={fieldErrors.phone ? true : undefined}
            aria-describedby={fieldErrors.phone ? "contact-phone-error" : undefined}
            onChange={(event) => {
              setPhone(sanitizePhoneInput(event.target.value));
              clearFieldError("phone");
            }}
            className="mt-1.5 h-11 w-full rounded-md border border-forest/20 bg-cream px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none aria-[invalid=true]:border-destructive"
            placeholder="+91 98488 78029"
          />
          {fieldErrors.phone ? (
            <span
              id="contact-phone-error"
              className="mt-1 block text-xs text-destructive"
            >
              {fieldErrors.phone}
            </span>
          ) : (
            <span className="mt-1 block text-xs text-ink-muted">
              10-digit Indian mobile number (optional +91).
            </span>
          )}
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-semibold uppercase tracking-wider text-forest">
          Email (optional if phone provided)
        </span>
        <input
          type="email"
          name="email"
          maxLength={254}
          autoComplete="email"
          value={email}
          aria-invalid={fieldErrors.email ? true : undefined}
          aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            clearFieldError("email");
          }}
          className="mt-1.5 h-11 w-full rounded-md border border-forest/20 bg-cream px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none aria-[invalid=true]:border-destructive"
          placeholder="you@example.com"
        />
        {fieldErrors.email ? (
          <span
            id="contact-email-error"
            className="mt-1 block text-xs text-destructive"
          >
            {fieldErrors.email}
          </span>
        ) : null}
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-forest">
            Enquiry Type
          </span>
          <select
            name="topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className="mt-1.5 h-11 w-full rounded-md border border-forest/20 bg-cream px-3.5 text-sm text-ink focus:border-forest focus:outline-none"
          >
            {topics.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-forest">
            Product (optional)
          </span>
          <select
            name="product"
            value={productSlug}
            onChange={(event) => setProductSlug(event.target.value)}
            className="mt-1.5 h-11 w-full rounded-md border border-forest/20 bg-cream px-3.5 text-sm text-ink focus:border-forest focus:outline-none"
          >
            <option value="">General / all products</option>
            {availableProducts.map((product) => (
              <option key={product.slug} value={product.slug}>
                {product.price > 0
                  ? `${product.name} (${formatPrice(product.promotionalPrice ?? product.price)})`
                  : `${product.name} (Price on request)`}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-semibold uppercase tracking-wider text-forest">
          Your Message <span aria-hidden="true">*</span>
        </span>
        <textarea
          name="message"
          required
          rows={4}
          maxLength={1900}
          value={message}
          aria-invalid={fieldErrors.message ? true : undefined}
          aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
          onChange={(event) => {
            setMessage(event.target.value);
            clearFieldError("message");
          }}
          className="mt-1.5 w-full resize-y rounded-md border border-forest/20 bg-cream px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none aria-[invalid=true]:border-destructive"
          placeholder="Write your product order or question..."
        />
        {fieldErrors.message ? (
          <span
            id="contact-message-error"
            className="mt-1 block text-xs text-destructive"
          >
            {fieldErrors.message}
          </span>
        ) : null}
      </label>

      <div className="flex flex-col gap-3 border-t border-forest/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">
          Our team responds by phone ({phoneDisplay}) or email ({emailDisplay}).
        </p>
        <Button
          type="submit"
          variant="forest"
          size="md"
          disabled={submitting}
          icon={<Send className="size-4" aria-hidden="true" />}
        >
          {submitting ? "Sending…" : "Send Enquiry"}
        </Button>
      </div>
    </form>
  );
}
