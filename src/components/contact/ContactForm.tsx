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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError(null);
    setSubmittedState(null);

    const candidateMessage = selectedProduct
      ? `[${topic} — ${selectedProduct.name}] ${message.trim()}`
      : `[${topic}] ${message.trim()}`;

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
    });

    if (!parsed.success) {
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
            onChange={(event) => {
              setName(event.target.value);
              setValidationError(null);
            }}
            className="mt-1.5 h-11 w-full rounded-md border border-forest/20 bg-cream px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none"
            placeholder="Full name"
          />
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
            onChange={(event) => {
              setPhone(sanitizePhoneInput(event.target.value));
              setValidationError(null);
            }}
            className="mt-1.5 h-11 w-full rounded-md border border-forest/20 bg-cream px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none"
            placeholder="+91 98488 78029"
          />
          <span className="mt-1 block text-xs text-ink-muted">
            10-digit Indian mobile number (optional +91).
          </span>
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
          onChange={(event) => {
            setEmail(event.target.value);
            setValidationError(null);
          }}
          className="mt-1.5 h-11 w-full rounded-md border border-forest/20 bg-cream px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none"
          placeholder="you@example.com"
        />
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
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            setValidationError(null);
          }}
          className="mt-1.5 w-full resize-y rounded-md border border-forest/20 bg-cream px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none"
          placeholder="Write your product order or question..."
        />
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
