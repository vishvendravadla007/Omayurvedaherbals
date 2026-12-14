"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { catalogueContent, formatPrice } from "@/content/catalogue";
import { getWhatsAppNumber } from "@/lib/whatsapp";

const topics = [
  "Order a product",
  "Price & availability",
  "Label or pack details",
  "General enquiry",
] as const;

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState<string>(topics[0]);
  const [productSlug, setProductSlug] = useState("");
  const [message, setMessage] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  const selectedProduct = catalogueContent.products.find(
    (product) => product.slug === productSlug,
  );

  const composed = [
    `Hello OM AYURVEDA HERBALS, my name is ${name.trim()}.`,
    `Topic: ${topic}.`,
    selectedProduct
      ? `Product: ${selectedProduct.name} (${formatPrice(selectedProduct.price)} INR).`
      : null,
    phone.trim() ? `Callback phone: ${phone.trim()}.` : null,
    message.trim() ? `\n${message.trim()}` : null,
  ]
    .filter(Boolean)
    .join(" ");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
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

    const url = `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(
      composed,
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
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
            Phone (optional)
          </span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="mt-1.5 h-11 w-full rounded-md border border-forest/20 bg-cream px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none"
            placeholder="+91 ..."
          />
        </label>
      </div>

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
            {catalogueContent.products.map((product) => (
              <option key={product.slug} value={product.slug}>
                {product.name} ({formatPrice(product.price)})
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
          Opens WhatsApp (+91 98488 78029) with your message prepared.
        </p>
        <Button
          type="submit"
          variant="forest"
          size="md"
          icon={<Send className="size-4" aria-hidden="true" />}
        >
          Send on WhatsApp
        </Button>
      </div>
    </form>
  );
}
