"use client";

import { Check, Copy, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { catalogueContent, formatPrice } from "@/content/catalogue";
import { getWhatsAppNumber, isWhatsAppConfigured } from "@/lib/whatsapp";

const topics = [
  "A product in the collection",
  "Price & availability",
  "Label or pack details",
  "A general enquiry",
] as const;

/**
 * Enquiry composer. Opens WhatsApp with a prepared message when
 * NEXT_PUBLIC_WHATSAPP_NUMBER is configured; otherwise copies the formatted
 * message cleanly so it can be shared once contact channels are published.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState<string>(topics[0]);
  const [productSlug, setProductSlug] = useState("");
  const [message, setMessage] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const selectedProduct = catalogueContent.studies.find(
    (study) => study.slug === productSlug,
  );

  const composed = [
    `Hello Omayurveda Herbals, my name is ${name.trim()}.`,
    `Enquiry topic: ${topic}.`,
    selectedProduct
      ? `Product: ${selectedProduct.name} (${formatPrice(selectedProduct.price)} INR).`
      : null,
    phone.trim() ? `Callback phone: ${phone.trim()}.` : null,
    message.trim() ? `\n${message.trim()}` : null,
  ]
    .filter(Boolean)
    .join(" ");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError(null);

    if (name.trim().length < 2) {
      setValidationError("Please enter your name (at least 2 characters).");
      return;
    }

    if (message.trim().length < 5) {
      setValidationError("Please enter a short message (at least 5 characters).");
      return;
    }

    if (isWhatsAppConfigured()) {
      const url = `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(
        composed,
      )}`;
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    try {
      await navigator.clipboard.writeText(composed);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {validationError ? (
        <div
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          {validationError}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-label text-forest">
            Your name <span aria-hidden="true">*</span>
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
            className="mt-1.5 h-11 w-full rounded-xl border border-forest/20 bg-cream px-4 text-sm text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none"
            placeholder="Full name"
          />
        </label>

        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-label text-forest">
            Phone (optional)
          </span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-forest/20 bg-cream px-4 text-sm text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none"
            placeholder="+91 ..."
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-label text-forest">
            Enquiry type
          </span>
          <select
            name="topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-forest/20 bg-cream px-4 text-sm text-ink focus:border-forest focus:outline-none"
          >
            {topics.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-label text-forest">
            Product (optional)
          </span>
          <select
            name="product"
            value={productSlug}
            onChange={(event) => setProductSlug(event.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-forest/20 bg-cream px-4 text-sm text-ink focus:border-forest focus:outline-none"
          >
            <option value="">General / no specific product</option>
            {catalogueContent.studies.map((study) => (
              <option key={study.slug} value={study.slug}>
                {study.name} ({formatPrice(study.price)})
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-semibold uppercase tracking-label text-forest">
          Your message <span aria-hidden="true">*</span>
        </span>
        <textarea
          name="message"
          required
          rows={4}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            setStatus("idle");
            setValidationError(null);
          }}
          className="mt-1.5 w-full resize-y rounded-xl border border-forest/20 bg-cream px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none"
          placeholder="Tell us which product or label detail you would like to ask about."
        />
      </label>

      <div className="flex flex-col gap-4 border-t border-forest/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-ink-muted">
          {isWhatsAppConfigured()
            ? "Your enquiry opens in WhatsApp with this message prepared."
            : "The WhatsApp number is being confirmed. Your message will be copied, ready to share."}
        </p>
        <Button
          type="submit"
          variant="forest"
          size="md"
          icon={<Send className="size-4" aria-hidden="true" />}
        >
          Prepare Enquiry
        </Button>
      </div>

      {status === "copied" || status === "error" ? (
        <div
          role="status"
          className="rounded-xl border border-forest/15 bg-sage-light px-4 py-3.5 text-sm leading-relaxed text-forest-deep"
        >
          <p className="flex items-center gap-2 font-semibold">
            {status === "copied" ? (
              <Check className="size-4" aria-hidden="true" />
            ) : (
              <Copy className="size-4" aria-hidden="true" />
            )}
            {status === "copied"
              ? "Your message is copied."
              : "Copy the message below."}
          </p>
          <p className="mt-2 whitespace-pre-line text-ink">{composed}</p>
        </div>
      ) : null}
    </form>
  );
}
