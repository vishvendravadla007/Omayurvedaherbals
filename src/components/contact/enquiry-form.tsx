"use client";

import { MessageCircle } from "lucide-react";
import type { FormEvent } from "react";

import { buttonClass } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";
import type { Product } from "@/types/catalogue";

const inputClass =
  "mt-1.5 h-11 w-full rounded-xl border border-line bg-cream/60 px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-forest/40 focus:bg-ivory focus:outline-none focus:ring-2 focus:ring-forest/15";

interface EnquiryFormProps {
  products: Product[];
}

export function EnquiryForm({ products }: EnquiryFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const productSlug = String(data.get("product") ?? "");
    const message = String(data.get("message") ?? "").trim();

    if (!name || !message) return;

    const product = products.find((item) => item.slug === productSlug);
    const lines = [
      "Hello OM Ayurveda Herbals,",
      `My name is ${name}.`,
      product
        ? `I would like to enquire about ${product.name}${product.priceConfirmed ? ` (MRP ${formatPrice(product.price)})` : ""}.`
        : "I have a general enquiry.",
      message,
      phone ? `You can reach me on ${phone}.` : null,
    ].filter(Boolean);

    window.open(
      whatsappUrl(lines.join("\n\n")),
      "_blank",
      "noopener,noreferrer",
    );
    form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="text-[11px] font-bold uppercase tracking-[0.1em] text-forest-soft"
          >
            Your name <span className="text-brick">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Full name"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="enquiry-phone"
            className="text-[11px] font-bold uppercase tracking-[0.1em] text-forest-soft"
          >
            Phone <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Your phone number"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-product"
          className="text-[11px] font-bold uppercase tracking-[0.1em] text-forest-soft"
        >
          Product of interest
        </label>
        <select
          id="enquiry-product"
          name="product"
          defaultValue=""
          className={inputClass}
        >
          <option value="">General enquiry</option>
          {products.map((product) => (
            <option key={product.id} value={product.slug}>
              {product.name} — {formatPrice(product.price)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="text-[11px] font-bold uppercase tracking-[0.1em] text-forest-soft"
        >
          Your message <span className="text-brick">*</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          required
          rows={4}
          placeholder="Tell us what you would like to know about the product, pack size or price."
          className="mt-1.5 w-full resize-y rounded-xl border border-line bg-cream/60 px-3.5 py-3 text-sm leading-relaxed text-ink placeholder:text-muted/70 focus:border-forest/40 focus:bg-ivory focus:outline-none focus:ring-2 focus:ring-forest/15"
        />
      </div>

      <button
        type="submit"
        className={buttonClass("primary", "lg", "w-full")}
      >
        <MessageCircle size={17} aria-hidden="true" />
        Send enquiry via WhatsApp
      </button>

      <p className="text-center text-[10.5px] leading-relaxed text-muted">
        This opens WhatsApp with a prepared message. Nothing is stored on this
        website. Prefer email?{" "}
        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="font-semibold text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink"
        >
          {siteConfig.contact.email}
        </a>
      </p>
    </form>
  );
}
